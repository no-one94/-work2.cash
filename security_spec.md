# Security Specification — Saedni 3-Day Income Coach

## 1. Data Invariants
1. Every document under `/users/{userId}` and its subcollections (`plans`, `steps`, `earnings`, `coachMessages`) belongs strictly to the authenticated, email-verified user whose `request.auth.uid == userId`.
2. Subcollection documents (`steps`, `earnings`, `coachMessages`) cannot exist without an existing parent `plan` owned by `request.auth.uid` (verified via Master Gate `get()`).
3. `capitalBudget` on an `IncomePlan` must always satisfy `0 <= capitalBudget <= 5`.
4. `targetAmount` on an `IncomePlan` must satisfy `5 <= targetAmount <= 5000`.
5. Once an `IncomePlan` reaches terminal state `status == 'completed'`, it cannot be reopened or mutated.
6. Immutable ownership/identity fields (`ownerId`, `planId`, `uid`, `createdAt`) cannot be modified on update.
7. Server timestamp integrity (`request.time`) is strictly enforced on `createdAt` and `updatedAt`.
8. No ghost fields are allowed (`keys().hasOnly(...)` on create and `affectedKeys().hasOnly(...)` on update).
9. `ideasBank/{ideaId}` writes are strictly restricted to verified admins (`email_verified == true && email == 'mooliemat@gmail.com'`), and list queries require `isActive == true` (unless admin).
10. `buddyCheckins/{checkinId}` contains zero sensitive PII (no email/phone), restricts creates/updates/deletes to the verified `ownerId == request.auth.uid`, and bounds list queries to signed-in users with `isActive == true`.
11. `buddyPairs/{pairId}` allows creation only in `'searching'` state with `user1Id == request.auth.uid`, `user2Id == ''`, and server timestamps (`request.time`); joining transitions `'searching'` to `'active'` and progress updates are strictly partitioned to `user1Progress` (for `user1Id`) or `user2Progress` (for `user2Id`).
12. `buddyPairs/{pairId}/messages/{messageId}` enforces the Master Gate `get()` on the parent `buddyPairs/{pairId}` document so only `user1Id` or `user2Id` may read/list messages, only active participants can send messages with `senderId == request.auth.uid` and `timestamp == request.time`, and only the recipient can mark `isRead`.
13. `buddyReports/{reportId}` allows create only by a verified participant of the referenced `buddyPairs/{pairId}` (`reporterId == request.auth.uid`), with read/list strictly locked to verified admins.
14. `userBadges/{userId}` enforces strict single-tenant ownership (`request.auth.uid == userId`), denies collection `list`, bounds the `badges` array (`<= 20`), validates integer bounds on `totalPoints` and `level`, and enforces `updatedAt == request.time`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Cross-Tenant Plan Read/Write**: User B attempts to read or create `/users/userA/plans/plan1`. Must return `PERMISSION_DENIED`.
2. **Identity Spoofing on Create**: User A creates `/users/userA/plans/plan1` with `ownerId: "userB"`. Must return `PERMISSION_DENIED`.
3. **Ghost Field / Shadow Update**: User A creates a plan with an extra field `isAdmin: true` or `verifiedBoost: 999`. Must return `PERMISSION_DENIED`.
4. **Capital Budget Constraint Bypass**: User A creates a plan with `capitalBudget: 50` (exceeding max $5). Must return `PERMISSION_DENIED`.
5. **Unverified Email Bypass**: User with `email_verified: false` attempts to write a plan or step. Must return `PERMISSION_DENIED`.
6. **Orphaned Step Injection**: User A creates a step under `/users/userA/plans/nonExistentPlan/steps/step1`. Must return `PERMISSION_DENIED`.
7. **ID Poisoning**: User A attempts to create a document with a 300-character ID or invalid characters (`../hack`). Must return `PERMISSION_DENIED`.
8. **Timestamp Forgery**: User A creates a plan with backdated `createdAt` not equal to `request.time`. Must return `PERMISSION_DENIED`.
9. **Terminal State Mutation**: User A attempts to update `targetAmount` or revert `status` after `status` is `'completed'`. Must return `PERMISSION_DENIED`.
10. **Immutable Field Hijack**: User A updates a step and tries to change `planId` or `ownerId`. Must return `PERMISSION_DENIED`.
11. **Denial-of-Wallet Large String Injection**: User A sends a 100KB `instructions` string in a `PlanStep`. Must return `PERMISSION_DENIED`.
12. **Blanket List Query Scraping**: User B runs a list query on `/users/userA/plans`. Must return `PERMISSION_DENIED`.
13. **Non-Admin Ideas Bank Write**: Regular user attempts to create or update `/ideasBank/idea_999`. Must return `PERMISSION_DENIED`.
14. **Buddy Checkin Impersonation & Unfiltered Scrape**: Unauthenticated user lists `/buddyCheckins`, or User B attempts to delete User A's checkin. Must return `PERMISSION_DENIED`.
15. **Third-Party Buddy Chat Eavesdropping**: User C (not `user1Id` or `user2Id` of `pair_001`) attempts `get`, `list`, or `create` on `/buddyPairs/pair_001/messages`. Must return `PERMISSION_DENIED`.
16. **Partner Progress Tampering**: `user1Id` attempts to overwrite `user2Progress` or edit message `text` in `/buddyPairs/pair_001`. Must return `PERMISSION_DENIED`.
17. **Confidential Report Exposure**: Non-admin user attempts `get` or `list` on `/buddyReports`. Must return `PERMISSION_DENIED`.
18. **Cross-Tenant UserBadges Tampering**: User B attempts to read or inflate `totalPoints`/`level` at `/userBadges/userA`. Must return `PERMISSION_DENIED`.

