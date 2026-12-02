# Super Admin Account Recovery Guide

**Scope:** Emergency recovery when all `SUPER_ADMIN` accounts are inaccessible (lost password, deactivated, or locked)  
**Recovery Utility:** [scripts/recover-super-admin.js](file:///D:/MattStefanelli_Website/scripts/recover-super-admin.js) (`npm run admin:recover`)  

---

## 1. Security Principles for Emergency Recovery

1. **Initial Setup Never Reopens:** `/admin/setup` and `POST /api/admin/setup` remain permanently disabled once the first Super Admin has been created.
2. **No Public Escalation Endpoint:** There is zero public or unauthenticated HTTP endpoint that creates a Super Admin or elevates a Coordinator/Doctor to `SUPER_ADMIN`.
3. **Controlled Out-of-Band Verification:** Recovery requires authorized shell/infrastructure access plus written/verbal clinic identity confirmation before executing the server recovery CLI.
4. **Session Invalidation & Audit Trail:** Executing recovery revokes all active sessions (`tokenVersion` increment + `UserSession.revokedAt`) and records `SUPER_ADMIN_RECOVERY_ISSUED` / `SUPER_ADMIN_RECOVERY_COMPLETED` inside `AuditLog`.

---

## 2. Verification Before Recovery

Before issuing a recovery link, the authorized technical operator must verify the clinic principal's identity through an established trusted channel (registered clinic phone/WhatsApp + written confirmation from the clinic medical director or business entity contact, accompanied by a support reference).

---

## 3. Executing Controlled Super Admin Recovery

1. Open an authorized shell session with access to the production server / database environment (`DATABASE_URL`).
2. Run the recovery CLI targeting an **existing** `SUPER_ADMIN` email address:

   ```bash
   npm run admin:recover -- --email <existing-super-admin-email> --reason "Verified Clinic Director Request #REF"
   ```

3. What `scripts/recover-super-admin.js` enforces inside an atomic transaction:
   - Verifies the account exists AND already holds `role === 'SUPER_ADMIN'` (refuses to run for unknown emails or non-Super-Admin users).
   - Clears any `failedLoginAttempts` / `lockedUntil` lockout and ensures `isActive = true` for that verified Super Admin.
   - Increments `tokenVersion` and sets `revokedAt = now()` across all open `UserSession` rows and earlier unused `PasswordResetToken` rows.
   - Creates a single-use `PasswordResetToken` (`isRecovery: true`, **`15`-minute expiry**, storing only its SHA-256 digest).
   - Writes `SUPER_ADMIN_RECOVERY_ISSUED` to `AuditLog`.
   - Prints a single-use `/admin/reset-password?token=...` URL once to the operator terminal.
4. Deliver the recovery link strictly through the verified private channel.
5. The clinic director opens the link within `15` minutes, sets a new strong password on `/admin/reset-password` (which consumes the token, writes `SUPER_ADMIN_RECOVERY_COMPLETED` to `AuditLog`, sends a security notice email if configured, and invalidates sessions), and signs in cleanly at `/admin/login`.
6. Once signed in, review `/admin/audit-logs` and `/admin/users` to confirm no unauthorized accounts or changes exist.
