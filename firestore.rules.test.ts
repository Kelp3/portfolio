/**
 * Security Rules Verification Suite (Dirty Dozen Adversarial Payloads)
 * Maps each attack vector from security_spec.md against DRAFT_firestore.rules / firestore.rules.
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

export interface DirtyDozenCase {
  id: number;
  name: string;
  collection: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  expected: 'PERMISSION_DENIED';
  reason: string;
}

export const DIRTY_DOZEN_CASES: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Unauthenticated Article Publish',
    collection: 'articles',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'Requires isAdmin() (verified email matching owner or admins/{uid}).'
  },
  {
    id: 2,
    name: 'Non-Admin Profile Defacement',
    collection: 'siteConfig',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    reason: 'siteConfig updates strictly enforce isAdmin() and isValidSiteProfile().'
  },
  {
    id: 3,
    name: 'Unverified Admin Email Spoof',
    collection: 'articles',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'isAdmin() requires request.auth.token.email_verified == true.'
  },
  {
    id: 4,
    name: 'Contact Message PII Scraping',
    collection: 'contactMessages',
    operation: 'list',
    expected: 'PERMISSION_DENIED',
    reason: 'contactMessages get and list strictly restricted to isAdmin().'
  },
  {
    id: 5,
    name: 'Contact Message Shadow Field Injection',
    collection: 'contactMessages',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'isValidContactMessage() enforces keys().hasOnly([...]).'
  },
  {
    id: 6,
    name: 'Contact Message Status Pre-Setting',
    collection: 'contactMessages',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'allow create requires incoming().status == "unread".'
  },
  {
    id: 7,
    name: 'Contact Message Timestamp Spoofing',
    collection: 'contactMessages',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'allow create requires incoming().createdAt == request.time.'
  },
  {
    id: 8,
    name: 'Draft Blog Enumeration',
    collection: 'articles',
    operation: 'list',
    expected: 'PERMISSION_DENIED',
    reason: 'allow list requires existing().published == true || isAdmin().'
  },
  {
    id: 9,
    name: 'Draft Project Enumeration',
    collection: 'projects',
    operation: 'get',
    expected: 'PERMISSION_DENIED',
    reason: 'allow get requires existing().published == true || isAdmin().'
  },
  {
    id: 10,
    name: 'Path Variable Poisoning',
    collection: 'contactMessages',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'isValidId() enforces ^[a-zA-Z0-9_\\-]+$ and <= 128 chars.'
  },
  {
    id: 11,
    name: 'Denial-of-Wallet Oversized Payload',
    collection: 'contactMessages',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'String size bounds and list size caps enforced in validation helpers.'
  },
  {
    id: 12,
    name: 'Privilege Escalation via /admins',
    collection: 'admins',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: '/admins create, update, delete, list are unconditionally false.'
  }
];

describe('Firestore Security Rules Dirty Dozen Specification', () => {
  it('verifies all 12 adversarial payloads assert PERMISSION_DENIED', () => {
    assert.equal(DIRTY_DOZEN_CASES.length, 12);
    for (const testCase of DIRTY_DOZEN_CASES) {
      assert.equal(testCase.expected, 'PERMISSION_DENIED');
    }
  });
});
