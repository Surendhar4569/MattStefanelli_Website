# Admin User Management & RBAC Guide

**Management Screen:** `/admin/users`  
**Required Permission:** `users.manage` (`SUPER_ADMIN` only)  

---

## 1. Staff Role Model

Staff accounts support three distinct server-enforced roles ([lib/rbac.ts](file:///D:/MattStefanelli_Website/lib/rbac.ts)):

| Role | Intended Clinic Staff | Key Capabilities | Restrictions |
|---|---|---|---|
| `SUPER_ADMIN` | Clinic Director / Practice Owner | All `18` permissions: user & role governance, email logs, audit trail, deletion/retention, all enquiries & clinical notes | Cannot deactivate/demote self or leave zero active Super Admins |
| `COORDINATOR` | Clinic Administrator / Reception | View & manage all enquiries, triage confidential inbox, assign cases, schedule consultations, manage follow-ups, internal notes | No `users.manage`, `roles.manage`, `email.configure`, `audit.read`, `enquiries.delete`, or `notes.clinical` |
| `DOCTOR` | Surgeon / Attending Physician | View dashboard & assigned consultations/messages, author internal & `CLINICAL` medical notes, update assigned consultation schedules/follow-ups | Strictly scoped (`403`) from unassigned enquiries, unassigned confidential messages, and all admin/governance pages |

---

## 2. Inviting Additional Staff Users (Zero Plaintext Passwords)

1. Sign in as a `SUPER_ADMIN` and open **Staff Users** (`/admin/users`).
2. Fill out **Invite Authorized Staff Member**:
   - **Staff Full Name**
   - **Staff Email Address** (must be unique; duplicate emails are rejected with HTTP `409`)
   - **Role** (`COORDINATOR`, `DOCTOR`, or `SUPER_ADMIN`)
3. Click **Send Staff Invitation**.
4. What happens behind the scenes (`POST /api/admin/users`):
   - Creates `AdminUser` in **Pending Activation** state (`isActive: false`, locked unguessable password hash).
   - Stores a SHA-256 hash of a random 256-bit single-use token inside `UserInvitation` (`48`-hour validity).
   - If Resend email is configured (`EMAIL_API_KEY`), emails the private `/admin/accept-invite?token=...` onboarding link.
   - If outbound email is unconfigured/offline (`emailDelivered: false`), displays a one-time copyable activation link banner solely to the authenticated Super Admin so you can share it out-of-band without ever setting a permanent password.
5. For unactivated accounts, click **Resend Invite** anytime to revoke the old invite and issue a fresh 48-hour token.

---

## 3. Managing Existing Staff Accounts

- **Search & Filters:** Filter the staff table by name/email search, role, or account state (`Active`, `Pending Activation`, `Deactivated`, `Temporarily Locked`).
- **Role Updates:** Changing a user's role prompts confirmation, updates `role` + `roleId`, increments `tokenVersion`, and immediately revokes active sessions so permissions reload cleanly on next sign-in.
- **Reset Link:** Click **Reset Link** on any active user to invalidate stale reset tokens and issue a fresh 1-hour single-use password reset token (emailed via Resend, or shown once to the Super Admin if email is unconfigured).
- **Unlock:** If a user triggers the 5-attempt lockout, click **Unlock** to clear `failedLoginAttempts` and `lockedUntil`.
- **Deactivate vs. Delete:** Clicking **Deactivate** confirms the action, sets `isActive: false`, increments `tokenVersion`, and stamps `UserSession.revokedAt` so active sessions terminate immediately. Historical enquiries, clinical notes, follow-ups, and audit logs remain preserved cleanly without loss.
- **Last Super Admin Guard:** The server blocks deactivating or demoting the final active `SUPER_ADMIN` account (HTTP `400`).
