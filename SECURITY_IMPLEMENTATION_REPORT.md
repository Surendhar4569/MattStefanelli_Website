# Security Implementation Report

**Scope:** Authentication, Authorization (RBAC), Public Intake Hardening, Encryption at Rest, Audit Logging & Transport Headers  
**Workspace:** `D:\MattStefanelli_Website`  

---

## 1. Critical Vulnerability Remediations

| Finding (Pre-Audit Baseline) | Remediation Implemented | File(s) |
|---|---|---|
| Unauthenticated `GET /api/enquiries` exposed all patient booking PII publicly | Enforced `requireAdminApi` + `enquiries.read_all` / `enquiries.read_assigned` (`401` if unauthenticated) + automatic `DOCTOR` assignment isolation | [route.ts](file:///D:/MattStefanelli_Website/app/api/enquiries/route.ts), [auth.ts](file:///D:/MattStefanelli_Website/lib/auth.ts) |
| Hardcoded fallback JWT signing key & committed default admin password | Removed fallback secret in `getJwtSecret()` (fails closed if `JWT_SECRET` missing or `< 16` chars); removed hardcoded password literal from `seed.js` (env-driven only) | [auth.ts](file:///D:/MattStefanelli_Website/lib/auth.ts), [seed.js](file:///D:/MattStefanelli_Website/prisma/seed.js) |
| Contact form caught network/server failure silently & showed false confirmation | Replaced fragile handler with explicit HTTP status handling, user-facing error banner, PDPL consent checkbox, and server reference code display | [ContactFormClient.tsx](file:///D:/MattStefanelli_Website/components/contact/ContactFormClient.tsx) |

---

## 2. Authentication & Session Security

- **Password Storage:** `bcryptjs` adaptive hashing (`bcrypt.genSalt(12)`). Password hashes are stripped from all `/api/auth/*` and `/api/admin/users/*` responses.
- **Session Tokens:** HS256 signed JWTs (`8h` / `28,800s` expiry via `SESSION_TTL_SECONDS`) stored in `HttpOnly`, `SameSite=Lax`, `Path=/`, production-`Secure` cookie (`ms_admin_session`).
- **Brute-Force Protection (`/api/auth/login`):**
  - Per-IP sliding-window rate limit (`15` requests / `15` min).
  - Per-email sliding-window rate limit (`8` requests / `15` min).
  - Database-persisted lockout: `5` consecutive failed password checks (`MAX_FAILED_ATTEMPTS = 5`) lock the account for `15` minutes (`LOCKOUT_MS = 15 * 60 * 1000`) and emit `LOGIN_LOCKED` to `AuditLog`.
- **Live Account Revocation:** `requireAdminApi` verifies the token signature AND queries `AdminUser` in Prisma on every request. Deactivating an account (`isActive = false`) or changing its role takes effect immediately without waiting for JWT expiry.
- **No Public Sign-Up:** Admin/staff accounts can only be provisioned by an authenticated `SUPER_ADMIN` via `POST /api/admin/users`.

---

## 3. Role-Based Access Control (RBAC) Matrix

Defined in [lib/rbac.ts](file:///D:/MattStefanelli_Website/lib/rbac.ts) and mirrored in PostgreSQL/SQLite `Role`, `Permission`, and `RolePermission` tables:

| Role | Assigned Permissions | Scope Summary |
|---|---|---|
| `SUPER_ADMIN` | All `18` permissions (`dashboard.view`, `enquiries.*`, `confidential.*`, `followups.*`, `notes.*`, `users.manage`, `roles.manage`, `email.configure`, `audit.read`) | Full operational, security, user management, deletion, and configuration control |
| `COORDINATOR` | `12` permissions (`dashboard.view`, `enquiries.read_all`, `enquiries.read_assigned`, `enquiries.update_status`, `enquiries.assign`, `enquiries.schedule_consultation`, `enquiries.close`, `confidential.read`, `confidential.manage`, `followups.read`, `followups.manage`, `notes.internal`) | Full intake triage, assignments, scheduling, follow-ups, internal notes; no clinical-only notes, hard deletion, user/role/email admin, or raw audit logs |
| `DOCTOR` | `9` permissions (`dashboard.view`, `enquiries.read_assigned`, `enquiries.update_status`, `enquiries.schedule_consultation`, `confidential.read`, `followups.read`, `followups.manage`, `notes.internal`, `notes.clinical`) | Scoped to assigned consultation requests (`assignedToId` / `EnquiryAssignment`) and confidential clinical review; authorized to author `CLINICAL` notes |

---

## 4. Intake Validation, Anti-Abuse & Encryption at Rest

- **Zod Schema Validation ([lib/validators.ts](file:///D:/MattStefanelli_Website/lib/validators.ts)):** Enforces field lengths, email normalization, treatment/format enums, and explicit PDPL consent on `POST /api/contact`.
- **Bot & Duplicate Controls:**
  - Hidden honeypot field (`website`) rejects automated bot payloads silently/safely.
  - Per-IP sliding-window rate limits (`checkRateLimit`) guard `POST /api/enquiries`, `POST /api/contact`, and `POST /api/auth/login`.
  - 10-minute duplicate consultation window detects identical recent submissions and returns `409` with the existing `referenceCode`.
- **AES-256-GCM Encryption at Rest ([lib/crypto.ts](file:///D:/MattStefanelli_Website/lib/crypto.ts)):**
  - Sensitive narrative fields (`AppointmentEnquiry.notes`, `ContactMessage.message`) are encrypted with `aes-256-gcm` (`enc:v1:<iv>:<tag>:<ciphertext>`) whenever `ENQUIRY_ENCRYPTION_KEY` (64 hex chars / 32-byte base64) is configured, and decrypted strictly server-side only after RBAC verification.
- **Same-Origin CSRF Guard:** Login, logout, and state-mutating endpoints validate `Origin`/`Referer` headers against `Host` / `NEXT_PUBLIC_SITE_URL` (`verifySameOriginRequest`).
- **Confidential Redaction:** Confidential message bodies are omitted from `CLINIC_CONFIDENTIAL_ALERT` notification emails and omitted from audit log detail strings.

---

## 5. HTTP Security Headers ([next.config.js](file:///D:/MattStefanelli_Website/next.config.js))

All routes emit:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` *(active when `NODE_ENV === 'production'`)*
