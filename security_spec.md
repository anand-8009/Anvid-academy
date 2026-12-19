# Security Specification — Fusion AI Skill Academy

## 1. Data Invariants
1. **Default-Deny Baseline**: Every unmapped path under `/databases/{database}/documents` is denied for all reads and writes.
2. **PII Isolation (`school_leads`, `course_enquiries`)**: Lead documents contain personal contact details (`email`, `phone`, `contactPersonName`, `fullName`). Public visitors may only `create` a lead document with `status == 'new'` and server timestamps (`createdAt == request.time`, `updatedAt == request.time`). Reading, listing, updating, or deleting lead documents is strictly restricted to verified administrators (`isAdmin()`).
3. **Immutable Lead Creation Fields**: Once a lead is created, `createdAt`, `sourcePage`, and core submitter fields cannot be altered even by updates; status transitions are explicitly allowlisted (`affectedKeys().hasOnly(['status', 'updatedAt'])`).
4. **Verified Admin Authentication**: Admin access requires `request.auth != null`, `request.auth.token.email_verified == true`, and either a bootstrapped academy admin email (`anandgupta800907@gmail.com` or `anandgupta8009@gmail.com`) or a matching document in `/admins/{request.auth.uid}`.
5. **Path ID & Payload Size Hardening**: All document IDs must match `^[a-zA-Z0-9_\-]+$` and be `<= 128` characters. Every string field enforces explicit min/max bounds and regex checks where applicable to prevent payload bloat.
6. **Public Catalogue Safety (`courses`, `projects`, `articles`, `faqs`)**: Public reads (`get`, `list`) are allowed only for documents where `resource.data.published == true` (or for admins), preventing unpublished drafts from leaking.

## 2. Adversarial Test Payloads ("Dirty Dozen")
1. **Shadow Field Injection on `school_leads`**: Sending `status: 'new'` plus extra field `isVerified: true` -> MUST fail `hasOnly(...)`.
2. **Forged Timestamp on `school_leads`**: Sending `createdAt: '2026-01-01T00:00:00Z'` instead of `request.time` -> MUST fail.
3. **Status Bypass on `school_leads` Create**: Sending `status: 'meeting_scheduled'` on create -> MUST fail `incoming().status == 'new'`.
4. **PII Scraping (`list` on `course_enquiries` as unauthenticated user)** -> MUST fail `isAdmin()`.
5. **PII Read (`get` on `school_leads/{id}` as signed-in non-admin user)** -> MUST fail `isAdmin()`.
6. **Unverified Admin Email Spoof (`email: 'anandgupta800907@gmail.com', email_verified: false`)** -> MUST fail `email_verified == true`.
7. **Self-Admin Escalation (`create` on `/admins/{uid}` by normal signed-in user)** -> MUST fail `isAdmin()`.
8. **Path ID Poisoning (1KB string as `{leadId}`)** -> MUST fail `isValidId(leadId)`.
9. **Denial-of-Wallet String Bloat (10KB `message` in `course_enquiries`)** -> MUST fail `message.size() <= 1500`.
10. **Invalid Email Format (`email: 'not-an-email'` on `course_enquiries`)** -> MUST fail regex check.
11. **Unpublished Draft Leak (`get` / `list` on `/articles/{id}` where `published == false` by public user)** -> MUST fail `resource.data.published == true`.
12. **Type Poisoning on `courses` Update (`published: "yes"` string instead of boolean by admin)** -> MUST fail `isValidCourseEntry(incoming())`.
