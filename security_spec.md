# Firestore Security Specification (Domain AI Research Vault)

## 1. Data Invariants
1. Every `DomainAiThread` document belongs to exactly one authenticated, email-verified user (`ownerId == request.auth.uid`).
2. `ownerId` and `createdAt` are immutable after document creation.
3. All `createdAt` and `updatedAt` timestamps must match Firestore server `request.time`.
4. Every `ConsultationMessage` in `/domain_ai_threads/{threadId}/consultations/{msgId}` must belong to an existing parent `DomainAiThread` whose `ownerId` equals `request.auth.uid`.
5. No PII (`email`, `phone`, `address`) is stored in Firestore documents.
6. Every string field and array field (`tags`, max 8 items) has explicit upper length bounds to prevent resource exhaustion.

## 2. Adversarial Payloads Blocked ("Dirty Dozen")
1. **Cross-user read**: Unauthenticated or non-owner `get`/`list` on `/domain_ai_threads/{threadId}` -> Denied.
2. **Owner spoofing on create**: Setting `ownerId` to another user's UID -> Denied.
3. **Unverified email write**: Authenticated user with `email_verified == false` attempting `create`/`update` -> Denied.
4. **Shadow field injection**: Including an extra field `isAdmin: true` on `create` or `update` -> Denied via `keys().hasOnly(...)` and `affectedKeys().hasOnly(...)`.
5. **Immutable owner hijack on update**: Modifying `ownerId` or `createdAt` during `update` -> Denied.
6. **Client timestamp forgery**: Sending a fake past/future `createdAt` or `updatedAt` instead of `serverTimestamp()` (`request.time`) -> Denied.
7. **ID poisoning**: Document ID exceeding 128 chars or containing invalid characters (`../`, spaces, `$`) -> Denied via `isValidId()`.
8. **Payload bloat**: String exceeding schema limit (e.g. `answerGemini` > 50,000 chars or `title` > 200 chars) -> Denied.
9. **Array overflow / type poisoning**: `tags` with > 8 items or non-string first element -> Denied.
10. **Orphaned subcollection write**: Creating a consultation message under a non-existent or foreign `threadId` -> Denied via Master Gate `exists()` + `get()`.
11. **Invalid enum injection**: `category: "hacking"` or `reviewState: "superuser"` -> Denied.
12. **Blanket query scraping**: Calling `getDocs(collection(db, "domain_ai_threads"))` without `where("ownerId", "==", uid)` -> Denied by `allow list`.
