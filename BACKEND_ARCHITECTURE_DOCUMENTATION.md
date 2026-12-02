# Backend Architecture Documentation

**Workspace:** `D:\MattStefanelli_Website`  
**Runtime:** Next.js 14.2.18 App Router (Node.js Route Handlers + Edge Middleware)  
**ORM / Database:** Prisma Client `5.22.0` (`prisma/schema.prisma` for local SQLite; `prisma/schema.postgresql.prisma` for PostgreSQL production)  
**Validation:** Zod `^4.6.7` (`lib/validators.ts`)  

---

## 1. Layered Architecture Overview

1. **Edge Layer ([middleware.ts](file:///D:/MattStefanelli_Website/middleware.ts)):**
   - Intercepts `/admin/:path*` and redirects unauthenticated page requests (excluding `/admin/login`) to `/admin/login?next=...` via `ADMIN_COOKIE_NAME` (`ms_admin_session`).
   - Full cryptographic JWT verification, DB active-user validation, and role permission checks are enforced in Node.js Route Handlers (`requireAdminApi`) and Server Components (`getServerAdminSession`).
2. **Domain & Security Library (`lib/`):**
   - [lib/prisma.ts](file:///D:/MattStefanelli_Website/lib/prisma.ts): Singleton Prisma Client instance preventing hot-reload connection exhaustion.
   - [lib/auth.ts](file:///D:/MattStefanelli_Website/lib/auth.ts): `bcryptjs` (cost 12) password hashing/verification, HS256 JWT creation/verification (`JWT_SECRET`, `8h` TTL via `SESSION_TTL_SECONDS`), `requireAdminApi`, `getServerAdminSession`, and `HttpOnly` cookie options.
   - [lib/rbac.ts](file:///D:/MattStefanelli_Website/lib/rbac.ts): Defines 3 roles (`SUPER_ADMIN`, `COORDINATOR`, `DOCTOR`), 18 granular `PermissionCode` capabilities, and `hasPermission`.
   - [lib/crypto.ts](file:///D:/MattStefanelli_Website/lib/crypto.ts): AES-256-GCM authenticated field encryption (`encryptSensitiveField`, `decryptSensitiveField`) keyed by `ENQUIRY_ENCRYPTION_KEY`, with transparent fallback when unset and clean error tagging on decrypt failure.
   - [lib/validators.ts](file:///D:/MattStefanelli_Website/lib/validators.ts): Strict Zod schemas for consultations, contact/confidential queries, login, staff management, notes, follow-ups, and appointments.
   - [lib/rate-limit.ts](file:///D:/MattStefanelli_Website/lib/rate-limit.ts): Sliding-window in-memory rate limiter (`checkRateLimit`) protecting public submission endpoints and login routes.
   - [lib/security.ts](file:///D:/MattStefanelli_Website/lib/security.ts): Client IP extraction (`extractClientIp`), same-origin CSRF check (`verifySameOriginRequest`), safe reference code generation (`generateReferenceCode`), `writeAuditLog`, and HTML sanitization helpers.
   - [lib/email.ts](file:///D:/MattStefanelli_Website/lib/email.ts): Non-blocking Resend delivery client with exponential-backoff retry, `dedupeKey` idempotency, confidential body redaction, bilingual templates (`en`/`fr`), and `EmailNotificationLog` persistence.
3. **Configuration Hardening ([next.config.js](file:///D:/MattStefanelli_Website/next.config.js)):**
   - Configures global security response headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and production `Strict-Transport-Security`) alongside canonical treatment URL redirects.

---

## 2. API Endpoint Reference

### 2.1 Authentication Endpoints

| Endpoint | Method | Auth | Purpose |
|---|---|---|---|
| `/api/auth/login` | `POST` | Same-Origin + Rate Limit | Validates email/password, tracks failed attempts (`5` max -> `15m` lock), sets `ms_admin_session` cookie |
| `/api/auth/logout` | `POST` | Same-Origin | Clears `ms_admin_session` cookie and writes audit event if session present |
| `/api/auth/me` | `GET` | Authenticated (`requireAdminApi`) | Returns live `AdminUser` identity, role, and resolved permission list |

### 2.2 Public Enquiry & Contact Intake + Admin Access

| Endpoint | Method | Auth / Protection | Behavior |
|---|---|---|---|
| `/api/enquiries` | `POST` | Honeypot + Rate Limit + Zod + 10-min Dedupe | Persists `AppointmentEnquiry` (`REQUESTED` state), encrypts clinical notes if key set, returns `201` with `referenceCode`, dispatches clinic alert & patient acknowledgement asynchronously |
| `/api/enquiries` | `GET` | `requireAdminApi` (`enquiries.read_all` or `enquiries.read_assigned`) | Lists decrypted enquiries; `DOCTOR` role automatically scoped to assigned enquiries unless granted `enquiries.read_all` |
| `/api/enquiries/[id]` | `GET`, `PATCH`, `DELETE` | `requireAdminApi` + Role Checks | View details + notes/follow-ups/assignments, update status/assign staff (`enquiries.update_status` / `enquiries.assign`), or soft/hard delete (`enquiries.delete`) |
| `/api/contact` | `POST` | Honeypot + Rate Limit + Zod + Consent | Persists `ContactMessage` as `CONFIDENTIAL_QUERY` (`MS-CFQ-*`) or `GENERAL_CONTACT` (`MS-MSG-*`), encrypts message body at rest, triggers redacted clinic alert + patient confirmation |
| `/api/contact` | `GET` | `requireAdminApi` (`confidential.read`) | Lists confidential queries or general contact messages (filterable by `enquiryType`, `status`, `isRead`) |
| `/api/contact/[id]` | `GET`, `PATCH`, `DELETE` | `requireAdminApi` (`confidential.read` / `confidential.manage` / `enquiries.delete`) | View single message with notes/follow-ups, toggle read state / status / assignment, or delete (`SUPER_ADMIN`) |

### 2.3 Clinic CRM Endpoints (`/api/admin/*`)

| Endpoint | Methods | Required Permissions | Purpose |
|---|---|---|---|
| `/api/admin/dashboard` | `GET` | `dashboard.view` | Aggregates live totals, 14-day daily counts, unread confidential count, overdue follow-ups, failed email count, and recent audit activity |
| `/api/admin/notes` | `POST` | `notes.internal` / `notes.clinical` | Appends coordinator or doctor clinical notes linked to `AppointmentEnquiry` or `ContactMessage` |
| `/api/admin/follow-ups` | `GET`, `POST` | `followups.read` / `followups.manage` | Lists follow-up queue (filter by status/assignee) and schedules new follow-up tasks |
| `/api/admin/follow-ups/[id]` | `PATCH`, `DELETE` | `followups.manage` | Marks follow-up complete/overdue/cancelled or deletes a follow-up item |
| `/api/admin/consultations` | `GET`, `POST` | `enquiries.read_*` / `enquiries.schedule_consultation` | Lists `ConsultationAppointment` slots and schedules verified clinical appointments (`CONFIRMED`, `COMPLETED`, `CANCELLED`, etc.) |
| `/api/admin/consultations/[id]` | `PATCH` | `enquiries.schedule_consultation` | Updates scheduled time, consultation format (`IN_PERSON` / `VIDEO`), clinic location, or completion status |
| `/api/admin/users` | `GET`, `POST` | `users.manage` (or active staff dropdown lookup on assign) | Lists clinic staff accounts (sanitized without `passwordHash`) and creates new staff accounts |
| `/api/admin/users/[id]` | `PATCH` | `users.manage` | Updates staff role, active status, unlocks locked accounts, or resets password |
| `/api/admin/roles` | `GET` | `roles.manage` | Returns persisted `Role`, `Permission`, and `RolePermission` mappings + per-role staff counts |
| `/api/admin/email-logs` | `GET`, `POST` | `email.configure` | Inspects email configuration health (masked), `EmailNotificationLog` records, and triggers manual retry for failed deliveries |
| `/api/admin/audit-logs` | `GET` | `audit.read` | Paginated audit trail covering authentication, enquiry modifications, assignments, and notification events |

---

## 3. Data Privacy & Failure-Tolerant Request Lifecycle

- **Non-blocking notifications:** Public `POST /api/enquiries` and `POST /api/contact` commit the patient record to Prisma *before* awaiting or catching transactional email delivery. An outage or missing `EMAIL_API_KEY` logs `FAILED` or `SKIPPED_NOT_CONFIGURED` in `EmailNotificationLog` while still returning `201 Created` to the patient.
- **No confidential leaks:** Confidential message content is never included in Clinic Alert email bodies, server console logs, or public API responses; authorized staff must sign in to `/admin/enquiries/confidential` to read encrypted message content.
