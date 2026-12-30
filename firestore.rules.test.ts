/**
 * Firestore Security Rules Test Specification (TDD)
 * Covers the Dirty Dozen attack vectors and legitimate flows for /users/{userId}.
 */

export interface SecurityTestCase {
  name: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  auth: { uid: string; email_verified: boolean } | null;
  queryLimit?: number;
  existingData?: Record<string, unknown>;
  incomingData?: Record<string, unknown>;
  expected: 'ALLOW' | 'DENY';
}

const VALID_TIMESTAMP = 'SERVER_TIMESTAMP_REQUEST_TIME';

const BASE_USER_DOC = {
  displayName: 'Sofía Martínez',
  photoURL: 'https://lh3.googleusercontent.com/a/example',
  points: 20,
  correctCount: 2,
  wrongCount: 0,
  updatedAt: VALID_TIMESTAMP,
};

export const FIRESTORE_SECURITY_TEST_CASES: SecurityTestCase[] = [
  // Legitimate Flows
  {
    name: 'Public visitor can list bounded top 20 leaderboard',
    operation: 'list',
    path: '/users',
    auth: null,
    queryLimit: 20,
    expected: 'ALLOW',
  },
  {
    name: 'Verified owner can create initial zero-point profile',
    operation: 'create',
    path: '/users/user_abc',
    auth: { uid: 'user_abc', email_verified: true },
    incomingData: {
      ...BASE_USER_DOC,
      points: 0,
      correctCount: 0,
      wrongCount: 0,
    },
    expected: 'ALLOW',
  },
  {
    name: 'Verified owner can sync Google displayName and photoURL',
    operation: 'update',
    path: '/users/user_abc',
    auth: { uid: 'user_abc', email_verified: true },
    existingData: BASE_USER_DOC,
    incomingData: {
      ...BASE_USER_DOC,
      displayName: 'Sofía M.',
      photoURL: 'https://lh3.googleusercontent.com/a/updated',
    },
    expected: 'ALLOW',
  },
  {
    name: 'Verified owner can add +10 points for correct answer',
    operation: 'update',
    path: '/users/user_abc',
    auth: { uid: 'user_abc', email_verified: true },
    existingData: BASE_USER_DOC,
    incomingData: {
      ...BASE_USER_DOC,
      points: 30,
      correctCount: 3,
    },
    expected: 'ALLOW',
  },
  {
    name: 'Verified owner can subtract -3 points clamped at 0',
    operation: 'update',
    path: '/users/user_abc',
    auth: { uid: 'user_abc', email_verified: true },
    existingData: { ...BASE_USER_DOC, points: 2 },
    incomingData: {
      ...BASE_USER_DOC,
      points: 0,
      wrongCount: 1,
    },
    expected: 'ALLOW',
  },

  // Dirty Dozen Attack Vectors (Must all DENY)
  {
    name: 'DENY unverified email creating profile',
    operation: 'create',
    path: '/users/user_abc',
    auth: { uid: 'user_abc', email_verified: false },
    incomingData: { ...BASE_USER_DOC, points: 0, correctCount: 0, wrongCount: 0 },
    expected: 'DENY',
  },
  {
    name: 'DENY cross-user write to another student profile',
    operation: 'update',
    path: '/users/user_victim',
    auth: { uid: 'user_attacker', email_verified: true },
    existingData: BASE_USER_DOC,
    incomingData: { ...BASE_USER_DOC, points: 30, correctCount: 3 },
    expected: 'DENY',
  },
  {
    name: 'DENY creating profile with inflated initial points',
    operation: 'create',
    path: '/users/user_abc',
    auth: { uid: 'user_abc', email_verified: true },
    incomingData: { ...BASE_USER_DOC, points: 9999, correctCount: 0, wrongCount: 0 },
    expected: 'DENY',
  },
  {
    name: 'DENY score inflation (+100 in one write)',
    operation: 'update',
    path: '/users/user_abc',
    auth: { uid: 'user_abc', email_verified: true },
    existingData: BASE_USER_DOC,
    incomingData: { ...BASE_USER_DOC, points: 120, correctCount: 3 },
    expected: 'DENY',
  },
  {
    name: 'DENY negative points',
    operation: 'update',
    path: '/users/user_abc',
    auth: { uid: 'user_abc', email_verified: true },
    existingData: { ...BASE_USER_DOC, points: 0 },
    incomingData: { ...BASE_USER_DOC, points: -3, wrongCount: 1 },
    expected: 'DENY',
  },
  {
    name: 'DENY PII or extra field injection (email, role)',
    operation: 'create',
    path: '/users/user_abc',
    auth: { uid: 'user_abc', email_verified: true },
    incomingData: {
      ...BASE_USER_DOC,
      points: 0,
      correctCount: 0,
      wrongCount: 0,
      email: 'student@example.com',
      role: 'admin',
    },
    expected: 'DENY',
  },
  {
    name: 'DENY non-HTTPS javascript: photoURL injection',
    operation: 'update',
    path: '/users/user_abc',
    auth: { uid: 'user_abc', email_verified: true },
    existingData: BASE_USER_DOC,
    incomingData: { ...BASE_USER_DOC, photoURL: 'javascript:alert(1)' },
    expected: 'DENY',
  },
  {
    name: 'DENY unbounded list query (> 20 documents)',
    operation: 'list',
    path: '/users',
    auth: null,
    queryLimit: 100,
    expected: 'DENY',
  },
  {
    name: 'DENY profile deletion',
    operation: 'delete',
    path: '/users/user_abc',
    auth: { uid: 'user_abc', email_verified: true },
    expected: 'DENY',
  },
];
