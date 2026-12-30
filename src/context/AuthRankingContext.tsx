import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  type Timestamp,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  isFirebaseConfigured,
  OperationType,
} from '../lib/firebase';

export interface RankingUser {
  uid: string;
  displayName: string;
  photoURL: string;
  points: number;
  correctCount: number;
  wrongCount: number;
  updatedAt?: Timestamp | null;
}

export type GymScoreOutcome = 'correct' | 'partial' | 'wrong';

export interface ScoreToastEvent {
  id: number;
  delta: number;
  label: string;
  outcome: GymScoreOutcome;
}

interface AuthRankingContextValue {
  isConfigured: boolean;
  user: User | null;
  authReady: boolean;
  authBusy: boolean;
  authError: string | null;
  clearAuthError: () => void;
  currentUserProfile: RankingUser | null;
  leaderboard: RankingUser[];
  topThree: RankingUser[];
  leaderboardLoading: boolean;
  leaderboardError: string | null;
  scoreToast: ScoreToastEvent | null;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  recordGymScore: (deltaPoints: number, outcome: GymScoreOutcome) => Promise<void>;
}

const AuthRankingContext = createContext<AuthRankingContextValue | null>(null);

function sanitizeDisplayName(raw: string | null | undefined): string {
  const cleaned = (raw ?? '').trim().slice(0, 80);
  return cleaned.length > 0 ? cleaned : 'Estudiante';
}

function sanitizePhotoURL(raw: string | null | undefined): string {
  const cleaned = (raw ?? '').trim();
  if (cleaned.startsWith('https://') && cleaned.length <= 500) {
    return cleaned;
  }
  return '';
}

function parseNonNegativeInt(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return 0;
  return Math.max(0, Math.floor(value));
}

function mapDocToRankingUser(uid: string, data: Record<string, unknown>): RankingUser {
  return {
    uid,
    displayName: sanitizeDisplayName(
      typeof data.displayName === 'string' ? data.displayName : undefined,
    ),
    photoURL: sanitizePhotoURL(
      typeof data.photoURL === 'string' ? data.photoURL : undefined,
    ),
    points: parseNonNegativeInt(data.points),
    correctCount: parseNonNegativeInt(data.correctCount),
    wrongCount: parseNonNegativeInt(data.wrongCount),
    updatedAt: (data.updatedAt as Timestamp | null | undefined) ?? null,
  };
}

export function AuthRankingProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState<boolean>(!isFirebaseConfigured);
  const [authBusy, setAuthBusy] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [currentUserProfile, setCurrentUserProfile] = useState<RankingUser | null>(null);
  const [leaderboard, setLeaderboard] = useState<RankingUser[]>([]);
  const [leaderboardLoading, setLeaderboardLoading] = useState<boolean>(isFirebaseConfigured);
  const [leaderboardError, setLeaderboardError] = useState<string | null>(null);

  const [scoreToast, setScoreToast] = useState<ScoreToastEvent | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const clearAuthError = useCallback(() => {
    setAuthError(null);
  }, []);

  const ensureUserProfile = useCallback(async (firebaseUser: User) => {
    if (!db) return;
    const path = `users/${firebaseUser.uid}`;
    const userRef = doc(db, 'users', firebaseUser.uid);
    const displayName = sanitizeDisplayName(firebaseUser.displayName);
    const photoURL = sanitizePhotoURL(firebaseUser.photoURL);

    try {
      await runTransaction(db, async (tx) => {
        const snap = await tx.get(userRef);
        if (!snap.exists()) {
          tx.set(userRef, {
            displayName,
            photoURL,
            points: 0,
            correctCount: 0,
            wrongCount: 0,
            updatedAt: serverTimestamp(),
          });
          return;
        }

        const existing = snap.data() as Record<string, unknown>;
        const existingName =
          typeof existing.displayName === 'string' ? existing.displayName : '';
        const existingPhoto =
          typeof existing.photoURL === 'string' ? existing.photoURL : '';

        if (existingName !== displayName || existingPhoto !== photoURL) {
          tx.set(userRef, {
            displayName,
            photoURL,
            points: parseNonNegativeInt(existing.points),
            correctCount: parseNonNegativeInt(existing.correctCount),
            wrongCount: parseNonNegativeInt(existing.wrongCount),
            updatedAt: serverTimestamp(),
          });
        }
      });
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.WRITE, path);
      } catch {
        // Logged via handleFirestoreError; keep auth non-blocking for study experience.
      }
    }
  }, []);

  // Listen to Firebase Auth state
  useEffect(() => {
    if (!auth) {
      setAuthReady(true);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (nextUser) {
        void ensureUserProfile(nextUser);
      } else {
        setCurrentUserProfile(null);
      }
    });

    return () => unsubscribe();
  }, [ensureUserProfile]);

  // Real-time Top 20 leaderboard listener (shared by Gym Ranking & Home Top 3)
  useEffect(() => {
    if (!db) {
      setLeaderboardLoading(false);
      return;
    }

    setLeaderboardLoading(true);
    setLeaderboardError(null);

    const rankingQuery = query(
      collection(db, 'users'),
      orderBy('points', 'desc'),
      limit(20),
    );

    const unsubscribe = onSnapshot(
      rankingQuery,
      (snapshot) => {
        const rows = snapshot.docs.map((docSnap) =>
          mapDocToRankingUser(docSnap.id, docSnap.data() as Record<string, unknown>),
        );
        setLeaderboard(rows);
        setLeaderboardLoading(false);
        setLeaderboardError(null);
      },
      (error) => {
        setLeaderboardLoading(false);
        setLeaderboardError('No se pudo conectar con el ranking en tiempo real.');
        try {
          handleFirestoreError(error, OperationType.LIST, 'users');
        } catch {
          // Logged via handleFirestoreError; keep app usable offline or unconfigured.
        }
      },
    );

    return () => unsubscribe();
  }, []);

  // Real-time listener for current signed-in user's own score doc
  useEffect(() => {
    if (!db || !user) {
      setCurrentUserProfile(null);
      return;
    }

    const path = `users/${user.uid}`;
    const userRef = doc(db, 'users', user.uid);

    const unsubscribe = onSnapshot(
      userRef,
      (snap) => {
        if (snap.exists()) {
          setCurrentUserProfile(
            mapDocToRankingUser(snap.id, snap.data() as Record<string, unknown>),
          );
        } else {
          setCurrentUserProfile({
            uid: user.uid,
            displayName: sanitizeDisplayName(user.displayName),
            photoURL: sanitizePhotoURL(user.photoURL),
            points: 0,
            correctCount: 0,
            wrongCount: 0,
            updatedAt: null,
          });
        }
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.GET, path);
        } catch {
          // Logged via handleFirestoreError
        }
      },
    );

    return () => unsubscribe();
  }, [user]);

  // Cleanup toast timer
  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const signInWithGoogle = useCallback(async () => {
    if (!auth || !googleProvider) {
      setAuthError('El inicio de sesión no está disponible en este entorno.');
      return;
    }

    setAuthBusy(true);
    setAuthError(null);

    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user) {
        await ensureUserProfile(result.user);
      }
    } catch (error) {
      console.error('Google Sign-In error:', error);
      const code =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: unknown }).code)
          : '';
      const message =
        typeof error === 'object' && error !== null && 'message' in error
          ? String((error as { message?: unknown }).message)
          : String(error);
      if (
        code === 'auth/popup-closed-by-user' ||
        code === 'auth/cancelled-popup-request'
      ) {
        // User intentionally closed popup; no error banner needed.
      } else if (code === 'auth/unauthorized-domain') {
        const hostname =
          typeof window !== 'undefined' ? window.location.hostname : '';
        const detail = [code, message].filter(Boolean).join(' — ');
        setAuthError(
          hostname
            ? `Add this domain in Firebase: ${hostname} (${detail})`
            : detail,
        );
      } else {
        const detail = [code, message].filter(Boolean).join(' — ');
        setAuthError(
          detail || 'No se pudo iniciar sesión con Google. Intenta nuevamente.',
        );
      }
    } finally {
      setAuthBusy(false);
    }
  }, [ensureUserProfile]);

  const signOutUser = useCallback(async () => {
    if (!auth) return;
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signOut(auth);
    } catch {
      setAuthError('No se pudo cerrar la sesión. Intenta nuevamente.');
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const triggerScoreToast = useCallback(
    (deltaPoints: number, outcome: GymScoreOutcome) => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      const label =
        deltaPoints > 0
          ? `+${deltaPoints} pts`
          : deltaPoints < 0
            ? `${deltaPoints} pts`
            : '0 pts';

      setScoreToast({
        id: Date.now() + Math.random(),
        delta: deltaPoints,
        label,
        outcome,
      });

      toastTimerRef.current = window.setTimeout(() => {
        setScoreToast(null);
        toastTimerRef.current = null;
      }, 2200);
    },
    [],
  );

  const recordGymScore = useCallback(
    async (deltaPoints: number, outcome: GymScoreOutcome) => {
      if (!user || !db) return;

      const clampedDelta = Math.max(-3, Math.min(10, Math.round(deltaPoints)));
      triggerScoreToast(clampedDelta, outcome);

      const path = `users/${user.uid}`;
      const userRef = doc(db, 'users', user.uid);
      const displayName = sanitizeDisplayName(user.displayName);
      const photoURL = sanitizePhotoURL(user.photoURL);

      try {
        // Ensure initial 0/0/0 profile exists before applying bounded score delta
        // so both create (0) and update (delta in [-3, +10]) security rules succeed.
        await runTransaction(db, async (tx) => {
          const snap = await tx.get(userRef);
          if (!snap.exists()) {
            tx.set(userRef, {
              displayName,
              photoURL,
              points: 0,
              correctCount: 0,
              wrongCount: 0,
              updatedAt: serverTimestamp(),
            });
          }
        });

        await runTransaction(db, async (tx) => {
          const snap = await tx.get(userRef);
          const existing = (snap.data() ?? {}) as Record<string, unknown>;
          const prevPoints = parseNonNegativeInt(existing.points);
          const prevCorrect = parseNonNegativeInt(existing.correctCount);
          const prevWrong = parseNonNegativeInt(existing.wrongCount);

          const nextPoints = Math.max(0, prevPoints + clampedDelta);
          const nextCorrect = prevCorrect + (outcome === 'correct' ? 1 : 0);
          const nextWrong = prevWrong + (outcome === 'wrong' ? 1 : 0);

          tx.set(userRef, {
            displayName,
            photoURL,
            points: nextPoints,
            correctCount: nextCorrect,
            wrongCount: nextWrong,
            updatedAt: serverTimestamp(),
          });
        });
      } catch (error) {
        // Fallback if doc disappeared concurrently
        try {
          if (clampedDelta === 0 && outcome === 'partial') {
            await setDoc(userRef, {
              displayName,
              photoURL,
              points: 0,
              correctCount: 0,
              wrongCount: 0,
              updatedAt: serverTimestamp(),
            });
          }
          handleFirestoreError(error, OperationType.UPDATE, path);
        } catch {
          // Logged via handleFirestoreError; never interrupt the student's quiz session.
        }
      }
    },
    [triggerScoreToast, user],
  );

  const topThree = useMemo(() => leaderboard.slice(0, 3), [leaderboard]);

  const value = useMemo<AuthRankingContextValue>(
    () => ({
      isConfigured: isFirebaseConfigured && Boolean(auth && db),
      user,
      authReady,
      authBusy,
      authError,
      clearAuthError,
      currentUserProfile,
      leaderboard,
      topThree,
      leaderboardLoading,
      leaderboardError,
      scoreToast,
      signInWithGoogle,
      signOutUser,
      recordGymScore,
    }),
    [
      authBusy,
      authError,
      authReady,
      clearAuthError,
      currentUserProfile,
      leaderboard,
      leaderboardError,
      leaderboardLoading,
      recordGymScore,
      scoreToast,
      signInWithGoogle,
      signOutUser,
      topThree,
      user,
    ],
  );

  return (
    <AuthRankingContext.Provider value={value}>
      {children}
    </AuthRankingContext.Provider>
  );
}

export function useAuthRanking(): AuthRankingContextValue {
  const ctx = useContext(AuthRankingContext);
  if (!ctx) {
    throw new Error('useAuthRanking must be used within an AuthRankingProvider');
  }
  return ctx;
}
