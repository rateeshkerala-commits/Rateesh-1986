# Firestore Security Specification

## 1. Data Invariants
1. **Devotee Profile Isolation**: `/users/{userId}` contains no PII and is strictly readable and writable only by `{userId}` (with `role` locked to `'devotee'` on creation and immutable).
2. **Vratham Log Ownership**: `/users/{userId}/vratham/{planId}` belongs strictly to `{userId}`, bounded to max 41 day numbers and max 8 checklist strings, and server timestamps are strictly enforced (`request.time`).
3. **Forum Thread Integrity**: `/threads/{threadId}` must have `visibility == 'public'`, valid `section` and `language` enums, `authorId == request.auth.uid` on creation, `replyCount == 0` on creation, and server timestamps.
4. **Atomic Reply Synchronization**: Creating `/threads/{threadId}/replies/{replyId}` requires parent `/threads/{threadId}` to exist and be updated in the same `writeBatch` (`replyCount` incremented by 1 via `getAfter()`).
5. **Unity Pledge Integrity**: `/pledges/{pledgeId}` requires `authorId == request.auth.uid`, valid `region` and `role` enums, `visibility == 'public'`, and immutable `authorId`/`createdAt`.
6. **Regional Mandalam Directory & Atomic Membership**: `/mandalams/{mandalamId}` starts with `memberCount == 1` (or `>= 0` verified) on creation by `authorId == request.auth.uid`. Joining via `/mandalams/{mandalamId}/members/{userId}` requires `userId == request.auth.uid` and atomically increments parent `memberCount` by 1 via `getAfter()`.
7. **Live Pooja Session Integrity & Atomic Offerings**: `/poojaSessions/{sessionId}` requires `hostId == request.auth.uid` on creation with `participantCount == 1` and offering counters initialized to `0`. Joining via `/poojaSessions/{sessionId}/participants/{userId}` requires `userId == request.auth.uid` and atomically increments `participantCount` by 1. Creating `/poojaSessions/{sessionId}/offerings/{offeringId}` requires `authorId == request.auth.uid` and atomically increments the matching session counter (`diyaCount`, `flowerCount`, or `saranamCount`) by 1 via `getAfter()`.
8. **Platform Visit Counter Integrity**: `/platformStats/global` stores no PII, allows creation only at `totalVisits == 1`, allows updates only via strict `+1` increment (`incoming().totalVisits == existing().totalVisits + 1`) with `updatedAt == request.time`, and forbids arbitrary stat IDs or deletions.
9. **Ephemeral Online Presence Integrity**: `/presence/{sessionId}` stores only an unguessable session ID, valid `activeTab` enum, and server `lastSeenAt == request.time`; list queries are time-bounded to recent active sessions (`>= request.time - 15m`) to block historical scraping.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Self-Assigned Admin Role**: `users/u1` create with `{ role: 'admin', uid: 'u1', ... }` -> `PERMISSION_DENIED`.
2. **Identity Spoofing on Thread**: `threads/t1` create by `u1` with `{ authorId: 'u2', ... }` -> `PERMISSION_DENIED`.
3. **Shadow Field Injection on Thread**: `threads/t1` create with extra field `{ isPinned: true, ... }` -> `PERMISSION_DENIED`.
4. **Unverified Email Write**: Any write where `request.auth.token.email_verified == false` -> `PERMISSION_DENIED`.
5. **1MB String Poisoning**: `threads/t1` create with `body` > 4000 chars or invalid doc ID `t1/../../../bad` -> `PERMISSION_DENIED`.
6. **Non-Atomic Reply Creation**: Creating `threads/t1/replies/r1` without incrementing parent `replyCount` in the same batch -> `PERMISSION_DENIED`.
7. **Thread Hijack via Update**: `u2` updating `threads/t1` title/body owned by `u1` -> `PERMISSION_DENIED`.
8. **Fake Timestamp Injection**: Creating any doc with client-forged `createdAt` instead of `request.time` -> `PERMISSION_DENIED`.
9. **Private Vratham Cross-Read**: `u2` reading `users/u1/vratham/current` -> `PERMISSION_DENIED`.
10. **Pledge Role Enum Bypass**: `pledges/p1` create with `role: 'SuperAdmin'` -> `PERMISSION_DENIED`.
11. **Mandalam Member Spoofing**: `u2` creating `mandalams/m1/members/u1` -> `PERMISSION_DENIED`.
12. **Non-Atomic Mandalam Count Inflation**: Updating `mandalams/m1` `memberCount` from 5 to 500 without a matching member doc write -> `PERMISSION_DENIED`.
13. **Non-Atomic Pooja Offering**: Creating `poojaSessions/s1/offerings/o1` without incrementing the matching session offering counter by 1 in the same batch -> `PERMISSION_DENIED`.
14. **Pooja Stage Hijack**: Non-host `u2` changing `currentStage` or `status` of `poojaSessions/s1` -> `PERMISSION_DENIED`.
15. **Site Visit Counter Inflation**: Updating `platformStats/global` `totalVisits` by `+500` or creating `platformStats/custom` -> `PERMISSION_DENIED`.
16. **Presence Session Spoof & Unbounded List**: Creating `presence/s1` with mismatched `sessionId: 'other'` or invalid `activeTab`, or listing presence docs older than 15 minutes -> `PERMISSION_DENIED`.

