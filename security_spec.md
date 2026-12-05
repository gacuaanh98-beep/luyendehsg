# Anh's Corner — Firestore Security Specification

## 1. Data Invariants
1. **Admin Exclusivity**: Only an authenticated Google user with `email_verified == true` and `email == 'gacuaanh98@gmail.com'` can write exams, read/write `exam_secrets`, write `exams_sealed`, or read/list/update/delete `submissions`.
2. **Zero Answer-Key Leakage**: Public `/exams/{examId}` never stores answer keys or explanations. `/exam_secrets/{examId}` denies all non-admin reads and writes.
3. **Student Submission Privacy**: Students do not have accounts. Students may only `create` a validated `/submissions/{submissionId}` document with a high-entropy ID (`>= 16` chars). No student can `get`, `list`, `update`, or `delete` any submission.
4. **Published-Only Exam Listing**: Non-admin reads and list queries on `/exams/{examId}` are strictly restricted to `resource.data.published == true`.
5. **Strict Schema & Bounds**: Every write validates exact required/allowed keys (`hasAll` + `hasOnly`), string sizes, numeric bounds, array bounds, and server timestamps (`request.time`).

## 2. "Dirty Dozen" Adversarial Payloads (All Must Return PERMISSION_DENIED)
1. Unauthenticated `get` on `/exam_secrets/de-01` (Answer key leak attempt).
2. Unauthenticated `list` on `/submissions` (Student viewing peers' results).
3. Unauthenticated `get` on `/submissions/sub_1234567890123456` (Direct peer submission lookup).
4. Spoofed email (`email == 'gacuaanh98@gmail.com'`, `email_verified == false`) writing `/exams/de-01`.
5. Authenticated non-admin (`student@gmail.com`, `email_verified == true`) reading `/exam_secrets/de-01`.
6. Unauthenticated `list` on `/exams` without `published == true` (attempting to see hidden draft exams).
7. Shadow field injection on `/submissions/{id}` create (`{ ..., isAdmin: true }`).
8. Oversized string DoS on `/submissions/{id}` create (`studentName` length 5000).
9. Poisoned path ID (`../admin` or 200-char string) on `/submissions/{id}`.
10. Client-forged `createdAt` timestamp on `/submissions/{id}` create (not matching `request.time`).
11. Student attempting `update` or `delete` on their own `/submissions/{id}`.
12. Invalid `appsScriptStatus` enum (`"hacked"`) or negative `totalScore: -5` on `/submissions/{id}`.
