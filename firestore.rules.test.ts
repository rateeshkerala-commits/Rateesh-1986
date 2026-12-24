/**
 * Payload-First Security Test Specification for Ayyappa Sangam Firestore Rules.
 * Documents verification cases for the 12 adversarial "Dirty Dozen" payloads.
 */
export interface SecurityTestCase {
  id: string;
  collection: string;
  operation: 'create' | 'update' | 'get' | 'list' | 'delete';
  expected: 'PERMISSION_DENIED' | 'ALLOW';
  description: string;
}

export const DIRTY_DOZEN_CASES: SecurityTestCase[] = [
  {
    id: 'DD-01',
    collection: '/users/{userId}',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    description: 'Reject self-assigned elevated role (role != "devotee") on profile creation.',
  },
  {
    id: 'DD-02',
    collection: '/threads/{threadId}',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    description: 'Reject thread creation where authorId != request.auth.uid.',
  },
  {
    id: 'DD-03',
    collection: '/threads/{threadId}',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    description: 'Reject shadow fields (hasOnly check) on thread payload.',
  },
  {
    id: 'DD-04',
    collection: '/threads/{threadId}',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    description: 'Reject writes from unverified email tokens (email_verified != true).',
  },
  {
    id: 'DD-05',
    collection: '/threads/{threadId}',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    description: 'Reject oversized strings (> 4000 chars) or malformed IDs.',
  },
  {
    id: 'DD-06',
    collection: '/threads/{threadId}/replies/{replyId}',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    description: 'Reject standalone reply creation without atomic parent replyCount + 1.',
  },
  {
    id: 'DD-07',
    collection: '/threads/{threadId}',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    description: 'Reject title/body edit by non-owner devotee.',
  },
  {
    id: 'DD-08',
    collection: '/pledges/{pledgeId}',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    description: 'Reject client-forged createdAt timestamp != request.time.',
  },
  {
    id: 'DD-09',
    collection: '/users/{userId}/vratham/{planId}',
    operation: 'get',
    expected: 'PERMISSION_DENIED',
    description: 'Reject reading another user private 41-day Vratham log.',
  },
  {
    id: 'DD-10',
    collection: '/pledges/{pledgeId}',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    description: 'Reject invalid role or region enum on Unity Pledge.',
  },
  {
    id: 'DD-11',
    collection: '/mandalams/{mandalamId}/members/{userId}',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    description: 'Reject joining a Mandalam on behalf of another UID.',
  },
  {
    id: 'DD-12',
    collection: '/mandalams/{mandalamId}',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    description: 'Reject arbitrary memberCount inflation without atomic member document creation.',
  },
  {
    id: 'DD-13',
    collection: '/poojaSessions/{sessionId}/offerings/{offeringId}',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    description: 'Reject standalone Pooja offering without atomic parent offering counter increment.',
  },
  {
    id: 'DD-14',
    collection: '/poojaSessions/{sessionId}',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    description: 'Reject non-host attempt to change live Pooja stage or status.',
  },
  {
    id: 'DD-15',
    collection: '/platformStats/global',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    description: 'Reject arbitrary visit count inflation (must increment by exactly 1 with request.time).',
  },
  {
    id: 'DD-16',
    collection: '/presence/{sessionId}',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    description: 'Reject spoofed sessionId mismatch, invalid activeTab enum, or forged timestamp.',
  },
];
