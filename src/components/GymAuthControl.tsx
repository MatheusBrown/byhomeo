import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, LogOut, X } from 'lucide-react';
import { useAuthRanking } from '../context/AuthRankingContext';

function GoogleMark() {
  return (
    <svg
      className="w-4 h-4 shrink-0"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.3a7.21 7.21 0 0 1 0-4.6V6.6H1.28a12 12 0 0 0 0 10.8l4-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.94 1.18 15.23 0 12 0A12 12 0 0 0 1.28 6.6l4 3.1c.95-2.84 3.6-4.95 6.72-4.95Z"
      />
    </svg>
  );
}

export function UserAvatar({
  name,
  photoURL,
  sizeClass = 'w-7 h-7',
  textClass = 'text-[11px]',
}: {
  name: string;
  photoURL?: string | null;
  sizeClass?: string;
  textClass?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [photoURL]);

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('') || 'E';

  if (photoURL && !imgFailed) {
    return (
      <img
        src={photoURL}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${sizeClass} rounded-full object-cover shrink-0 ring-1 ring-black/[0.08] dark:ring-white/[0.12]`}
      />
    );
  }

  return (
    <span
      className={`${sizeClass} rounded-full shrink-0 inline-flex items-center justify-center bg-[#0E4D3A]/12 dark:bg-[#2EB68B]/18 text-[#0E4D3A] dark:text-[#2EB68B] font-semibold ${textClass} ring-1 ring-[#0E4D3A]/15 dark:ring-[#2EB68B]/25`}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}

export function GymAuthControl() {
  const {
    isConfigured,
    user,
    authReady,
    authBusy,
    authError,
    clearAuthError,
    currentUserProfile,
    signInWithGoogle,
    signOutUser,
  } = useAuthRanking();

  const [menuOpen, setMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  if (!isConfigured) {
    return null;
  }

  if (!authReady) {
    return (
      <div className="h-10 w-40 rounded-full bg-black/[0.05] dark:bg-white/[0.07] animate-pulse" />
    );
  }

  if (!user) {
    return (
      <div className="relative flex flex-col items-center sm:items-end">
        <button
          type="button"
          onClick={() => void signInWithGoogle()}
          disabled={authBusy}
          className="inline-flex items-center gap-2.5 h-10 px-4 rounded-full bg-white dark:bg-[#141716] border border-black/[0.08] dark:border-white/[0.12] text-[13px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-black/[0.16] dark:hover:border-white/[0.22] hover:bg-[#FAFAFB] dark:hover:bg-[#1A1E1C] active:scale-[0.98] transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <GoogleMark />
          <span>{authBusy ? 'Conectando...' : 'Entrar con Google'}</span>
        </button>

        {authError && (
          <div
            role="alert"
            className="mt-2 max-w-sm flex items-start gap-2 rounded-2xl bg-white dark:bg-[#181A19] border border-rose-500/25 px-3 py-2 text-[12px] text-rose-700 dark:text-rose-300 shadow-sm text-left"
          >
            <span className="leading-snug break-words min-w-0">{authError}</span>
            <button
              type="button"
              onClick={clearAuthError}
              aria-label="Cerrar aviso"
              className="p-0.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    );
  }

  const displayName =
    currentUserProfile?.displayName || user.displayName || 'Estudiante';
  const firstName = displayName.split(/\s+/)[0] || displayName;
  const photoURL = currentUserProfile?.photoURL || user.photoURL || '';
  const points = currentUserProfile?.points ?? 0;
  const correctCount = currentUserProfile?.correctCount ?? 0;
  const wrongCount = currentUserProfile?.wrongCount ?? 0;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-expanded={menuOpen}
        aria-haspopup="menu"
        className="inline-flex items-center gap-2.5 h-10 pl-1.5 pr-3 rounded-full bg-white dark:bg-[#141716] border border-black/[0.08] dark:border-white/[0.12] text-[13px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-black/[0.16] dark:hover:border-white/[0.22] transition-all cursor-pointer"
      >
        <UserAvatar name={displayName} photoURL={photoURL} sizeClass="w-7 h-7" />
        <span className="max-w-[110px] truncate">{firstName}</span>
        <span className="h-3.5 w-px bg-black/[0.1] dark:bg-white/[0.12]" aria-hidden="true" />
        <span className="font-mono text-[12px] font-semibold tabular-nums text-[#0E4D3A] dark:text-[#2EB68B]">
          {points.toLocaleString('es-AR')} pts
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#86868B] transition-transform duration-200 ${
            menuOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {menuOpen && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-64 rounded-[22px] bg-white/95 dark:bg-[#141716]/95 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.10] shadow-[0_16px_40px_rgba(0,0,0,0.12)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.45)] p-3 z-40 text-left"
        >
          <div className="flex items-center gap-3 px-2 py-2">
            <UserAvatar
              name={displayName}
              photoURL={photoURL}
              sizeClass="w-10 h-10"
              textClass="text-xs"
            />
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                {displayName}
              </p>
              <p className="text-[11px] text-[#6E6E73] dark:text-[#8E8E93] font-mono tabular-nums">
                {points.toLocaleString('es-AR')} pts en el Gym
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 my-2 px-1">
            <div className="rounded-xl bg-[#F5F5F7] dark:bg-white/[0.04] px-2.5 py-2">
              <p className="text-[10px] uppercase tracking-wider text-[#86868B]">
                Aciertos
              </p>
              <p className="text-[14px] font-semibold font-mono tabular-nums text-[#0E4D3A] dark:text-[#2EB68B]">
                {correctCount}
              </p>
            </div>
            <div className="rounded-xl bg-[#F5F5F7] dark:bg-white/[0.04] px-2.5 py-2">
              <p className="text-[10px] uppercase tracking-wider text-[#86868B]">
                Errores
              </p>
              <p className="text-[14px] font-semibold font-mono tabular-nums text-[#1D1D1F] dark:text-[#F5F5F7]">
                {wrongCount}
              </p>
            </div>
          </div>

          <div className="h-px bg-black/[0.06] dark:bg-white/[0.08] my-2" />

          <button
            type="button"
            role="menuitem"
            disabled={authBusy}
            onClick={() => {
              setMenuOpen(false);
              void signOutUser();
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] hover:text-rose-600 dark:hover:text-rose-400 hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Cerrar sesión</span>
          </button>
        </div>
      )}
    </div>
  );
}
