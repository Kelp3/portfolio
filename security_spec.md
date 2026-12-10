# Security Specification — Gideon Katwa Portfolio & Technical Blog

## 1. Data Invariants
1. **Admin Authority**: Only an authenticated user with a verified email matching the owner (`kelpikl30@gmail.com`) or a trusted record in `/admins/{uid}` can create, update, or delete `siteConfig`, `projects`, `articles`, or read/manage `contactMessages`.
2. **Draft Isolation**: Unpublished `projects` (`published == false`) and unpublished `articles` (`published == false`) must never be readable or listable by non-admin visitors.
3. **PII Isolation**: Visitor `contactMessages` contain `senderEmail` and personal correspondence; unauthenticated users and non-admin signed-in users must be blocked from `get`, `list`, `update`, and `delete` on `contactMessages`.
4. **Public Contact Write Integrity**: Any visitor submitting a contact message must supply all required validated fields within strict byte/character bounds, `status` strictly set to `'unread'`, and `createdAt == request.time`, with zero extra shadow fields.
5. **Immutable Audit Fields**: Document `createdAt` on `projects` and `articles` must remain immutable after creation (`incoming().createdAt == existing().createdAt`).
6. **Strict Schema Enforcement**: Every write enforces `keys().hasAll(...)` and `keys().hasOnly(...)` and strict string length / list size / regex guards.

## 2. The "Dirty Dozen" Attack Payloads
1. **Unauthenticated Article Publish**: Unauthenticated client creates `/articles/pwned` with `published: true` -> `PERMISSION_DENIED`.
2. **Non-Admin Profile Defacement**: Signed-in non-admin user updates `/siteConfig/profile` headline -> `PERMISSION_DENIED`.
3. **Unverified Admin Email Spoof**: Signed-in user with `email: 'kelpikl30@gmail.com'` and `email_verified: false` tries to create an article -> `PERMISSION_DENIED`.
4. **Contact Message PII Scraping**: Non-admin signed-in user attempts `get` or `list` on `/contactMessages` -> `PERMISSION_DENIED`.
5. **Contact Message Shadow Field Injection**: Visitor submits `/contactMessages/msg1` with extra `isAdmin: true` or `notes: 'x'` field -> `PERMISSION_DENIED`.
6. **Contact Message Status Pre-Setting**: Visitor submits `/contactMessages/msg2` with `status: 'replied'` instead of `'unread'` -> `PERMISSION_DENIED`.
7. **Contact Message Timestamp Spoofing**: Visitor submits `/contactMessages/msg3` with a backdated `createdAt` instead of `request.time` -> `PERMISSION_DENIED`.
8. **Draft Blog Enumeration**: Unauthenticated user queries `/articles` without `published == true` or reads an unpublished draft directly -> `PERMISSION_DENIED`.
9. **Draft Project Enumeration**: Unauthenticated user reads or lists `/projects` where `published == false` -> `PERMISSION_DENIED`.
10. **Path Variable Poisoning**: Admin or visitor attempts write to `/contactMessages/bad$id/..` or >128 char doc ID -> `PERMISSION_DENIED`.
11. **Denial-of-Wallet Oversized Payload**: Visitor submits contact `message` > 4000 chars or admin writes oversized unbounded arrays (>15 technologies) -> `PERMISSION_DENIED`.
12. **Privilege Escalation via `/admins`**: Non-admin signed-in user attempts to create `/admins/{theirUid}` -> `PERMISSION_DENIED`.
