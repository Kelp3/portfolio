# Security Specification — Netium Technologies Limited

## 1. Data Invariants
1. **Admin Authority**: Only an authenticated user with a verified email matching the authorised owner or a trusted record in `/admins/{uid}` can read, update, or delete `/contactMessages`.
2. **PII Isolation**: Visitor `contactMessages` contain `senderEmail` and inquiry details; unauthenticated users and non-admin signed-in users are blocked from `get`, `list`, `update`, and `delete` on `/contactMessages`.
3. **Public Contact Write Integrity**: Any visitor submitting a contact inquiry must supply validated fields within strict character bounds (`senderName`, `senderEmail`, `subject`, `message`), `status` strictly set to `'unread'`, and `createdAt == request.time`, with zero extra shadow fields.
4. **Client Spam Mitigation**: The contact form enforces an invisible honeypot check, minimum form-fill dwell duration, and post-submission cooldown.
