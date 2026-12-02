# Admin Login & Staff Portal User Guide

**Sign-In URL:** `/admin/login`  
**Password Reset URL:** `/admin/forgot-password`  

---

## 1. Signing In (`/admin/login`)

1. Navigate to `/admin/login`.
2. Enter your authorized clinic **Staff Email Address** and personal **Password** (use the eye toggle icon if you need to verify spelling before submitting).
3. Click **Sign In to Portal**.
4. On valid authentication of an active account:
   - A stateful `UserSession` record is persisted in PostgreSQL and bound to an `HttpOnly`, `SameSite=Lax` (`Secure` in production) session cookie (`ms_admin_session`, valid for `8` hours).
   - You are redirected directly to `/admin/dashboard` (or your requested `/admin/*` destination).

### Login Safety Notices
- Unknown emails, wrong passwords, pending unactivated accounts, and deactivated accounts intentionally receive the same generic error (`Invalid credentials or inactive staff account.`) so attackers cannot enumerate valid staff emails.
- After `5` consecutive incorrect password attempts, the account is temporarily locked for `15` minutes and a `LOGIN_LOCKED` audit record is created. Ask your Super Admin to unlock your account or initiate a reset link if locked out.

---

## 2. Signing Out Safely

- Always click **Sign Out** in the lower-left sidebar footer when leaving a workstation or shared clinic tablet.
- Clicking **Sign Out** calls `POST /api/auth/logout`, immediately marks your `UserSession` record `revokedAt = now()` in the database, records a `LOGOUT` audit entry, and clears your browser cookie. Any replay of the previous cookie is automatically rejected with HTTP `401`.

---

## 3. Activating a New Staff Account (`/admin/accept-invite`)

When a Super Admin invites a Coordinator, Doctor, or additional Super Admin:
1. Open your private activation link (`/admin/accept-invite?token=...`) received via clinic email (or encrypted hand-delivery if outbound email is not enabled yet). Links expire after `48` hours and can be used **once**.
2. Confirm your displayed name, email, and assigned role.
3. Choose and confirm a strong personal password (minimum `10` characters, upper/lower/number/symbol).
4. Submit **Activate & Save Password** — your account transitions cleanly to `Active`, and you are redirected to `/admin/login`.

---

## 4. Self-Service Password Reset (`/admin/forgot-password` & `/admin/reset-password`)

1. From `/admin/login`, select **Forgot Password?**.
2. Enter your clinic staff email and submit **Send Reset Link**.
3. If your account is active and email delivery is configured, you will receive a single-use reset link valid for `1` hour.
4. Set and confirm your new strong password on `/admin/reset-password`. Upon saving, all active portal sessions on other devices are immediately revoked (`tokenVersion` incremented + `UserSession.revokedAt` stamped).
