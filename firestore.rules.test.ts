// Phase 0 Security Rules Verification Suite (Dirty Dozen Test Cases)
// Target rules file: firestore.rules

export interface DirtyDozenScenario {
  id: number;
  name: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  auth: { uid: string; email_verified: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_SCENARIOS: DirtyDozenScenario[] = [
  {
    id: 1,
    name: 'Cross-Tenant Plan Write',
    operation: 'create',
    path: '/users/userA/plans/plan1',
    auth: { uid: 'userB', email_verified: true },
    payload: { ownerId: 'userB' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Identity Spoofing on Create',
    operation: 'create',
    path: '/users/userA/plans/plan1',
    auth: { uid: 'userA', email_verified: true },
    payload: { ownerId: 'userB' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Shadow Ghost Field Injection',
    operation: 'create',
    path: '/users/userA/plans/plan1',
    auth: { uid: 'userA', email_verified: true },
    payload: { ownerId: 'userA', isAdmin: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Capital Budget Above $5 Limit',
    operation: 'create',
    path: '/users/userA/plans/plan1',
    auth: { uid: 'userA', email_verified: true },
    payload: { ownerId: 'userA', capitalBudget: 25 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Unverified Email Write Attempt',
    operation: 'create',
    path: '/users/userA/plans/plan1',
    auth: { uid: 'userA', email_verified: false },
    payload: { ownerId: 'userA' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Orphaned Step Without Parent Plan',
    operation: 'create',
    path: '/users/userA/plans/missingPlan/steps/step1',
    auth: { uid: 'userA', email_verified: true },
    payload: { ownerId: 'userA', planId: 'missingPlan' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Path ID Poisoning',
    operation: 'create',
    path: `/users/userA/plans/${'a'.repeat(200)}`,
    auth: { uid: 'userA', email_verified: true },
    payload: { ownerId: 'userA' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Client Timestamp Forgery',
    operation: 'create',
    path: '/users/userA/plans/plan1',
    auth: { uid: 'userA', email_verified: true },
    payload: { ownerId: 'userA', createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Terminal Completed Plan Mutation',
    operation: 'update',
    path: '/users/userA/plans/completedPlan',
    auth: { uid: 'userA', email_verified: true },
    payload: { status: 'active' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Immutable PlanId Hijack on Step Update',
    operation: 'update',
    path: '/users/userA/plans/plan1/steps/step1',
    auth: { uid: 'userA', email_verified: true },
    payload: { planId: 'otherPlan', completed: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Oversized Instructions String Exhaustion',
    operation: 'create',
    path: '/users/userA/plans/plan1/steps/step1',
    auth: { uid: 'userA', email_verified: true },
    payload: { ownerId: 'userA', instructions: 'x'.repeat(10000) },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Cross-Tenant List Query Scraping',
    operation: 'list',
    path: '/users/userA/plans',
    auth: { uid: 'userB', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 13,
    name: 'Non-Admin Ideas Bank Write Attempt',
    operation: 'create',
    path: '/ideasBank/idea_999',
    auth: { uid: 'userA', email_verified: true },
    payload: { id: 'idea_999', isActive: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 14,
    name: 'Unauthenticated Buddy Checkins Scrape',
    operation: 'list',
    path: '/buddyCheckins',
    auth: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 15,
    name: 'Third-Party Buddy Chat Eavesdropping',
    operation: 'list',
    path: '/buddyPairs/pair_001/messages',
    auth: { uid: 'userC', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 16,
    name: 'Partner Progress Tampering',
    operation: 'update',
    path: '/buddyPairs/pair_001',
    auth: { uid: 'user1', email_verified: true },
    payload: { user2Progress: { currentAmount: 0, targetAmount: 50, completedTasks: 0 } },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 17,
    name: 'Non-Admin Buddy Report Read Attempt',
    operation: 'list',
    path: '/buddyReports',
    auth: { uid: 'user1', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 18,
    name: 'Cross-Tenant UserBadges Tampering',
    operation: 'update',
    path: '/userBadges/userA',
    auth: { uid: 'userB', email_verified: true },
    payload: { userId: 'userA', totalPoints: 9999, level: 10 },
    expected: 'PERMISSION_DENIED',
  },
];

