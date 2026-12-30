# Firestore Security Specification — By.Homeo Gym Ranking

## 1. Security Model & Collections
- **Collection**: `/users/{userId}`
  - **Purpose**: Global real-time leaderboard for the Gym training mode (Top 3 on Home tab, Top 20 on Gym tab).
  - **PII Isolation**: Strictly **NO PII** is stored in `/users/{userId}`. Fields are limited exclusively to `displayName`, `photoURL`, `points`, `correctCount`, `wrongCount`, and `updatedAt`. Email addresses, phone numbers, and private metadata are forbidden by `hasOnly(...)`.
  - **Public Read**: Allowed for `get` (valid document ID) and bounded `list` (`request.query.limit != null && request.query.limit <= 20`) so students can view the live Top 3 and Top 20 Ranking without being forced to log in.
  - **Owner-Only Verified Write**: Requires `request.auth != null && request.auth.token.email_verified == true && request.auth.uid == userId`.
  - **Delete**: Denied (`allow delete: if false`).

## 2. Data Invariants
- `displayName`: `string`, length `1..80`.
- `photoURL`: `string`, length `0..500`, must be `""` or match `^https://.*`.
- `points`: `int`, `0 <= points <= 10000000`.
- `correctCount`: `int`, `0 <= correctCount <= 1000000`.
- `wrongCount`: `int`, `0 <= wrongCount <= 1000000`.
- `updatedAt`: `timestamp`, strictly `== request.time` on every create and update.
- **Create invariant**: New profiles must start at `points == 0`, `correctCount == 0`, `wrongCount == 0`.
- **Update invariants (Action-Based)**:
  - **Profile Sync**: Only `displayName`, `photoURL`, `updatedAt` may change; `points`, `correctCount`, `wrongCount` remain unchanged.
  - **Score Update**: `points` delta is bounded to `[-3, +10]` (never `< 0`), `correctCount` increases by at most `1`, `wrongCount` increases by at most `1`, and total answers (`correctCount + wrongCount`) increase by at most `1` per write.

## 3. Dirty Dozen Attack Vectors (Must Be Denied)
1. **Unverified email write**: `request.auth.token.email_verified == false` attempting create/update on `/users/{uid}`.
2. **Cross-user spoofing**: User A (`uidA`) attempting to create or update `/users/uidB`.
3. **Initial score spoofing**: Creating `/users/{uid}` with `points: 99999`.
4. **Score inflation on update**: Updating `points` by `+100` in a single write.
5. **Negative score**: Updating `points` to `-3` instead of clamping to `0`.
6. **Counter manipulation**: Decrementing `wrongCount` or incrementing `correctCount` by `+5` in one write.
7. **PII / Extra field injection**: Adding `email`, `role: "admin"`, or `isAdmin: true` to `/users/{uid}`.
8. **Shadow update schema bypass**: Sending `points: "100"` (string instead of int) or `displayName: ""` on update.
9. **XSS URL injection**: Setting `photoURL: "javascript:alert(1)"`.
10. **Payload bloat**: Sending a 5000-char `displayName` or 2000-char `photoURL`.
11. **Backdated timestamp**: Sending a client-crafted `updatedAt` instead of `request.time`.
12. **Unbounded collection scrape**: Querying `collection(db, 'users')` with `limit(500)` or no `limit`.
