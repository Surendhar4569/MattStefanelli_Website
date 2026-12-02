# Production Deployment Checklist

Complete every verification item before exposing the CRM Admin Portal and patient intake forms to public production traffic.

---

## 1. Environment Secrets & Configuration

- [ ] Set `NODE_ENV="production"` in the hosting environment.
- [ ] Configure `NEXT_PUBLIC_SITE_URL="https://www.yourdomain.com"` (must match your canonical HTTPS origin for CSRF checks and email links).
- [ ] Generate a unique, high-entropy `JWT_SECRET` (minimum 32+ random characters / 64 hex bytes via `openssl rand -hex 32`).
- [ ] Generate and store a persistent `ENQUIRY_ENCRYPTION_KEY` (64 hex characters via `openssl rand -hex 32`). **Back up this key in your password vault / secret manager**—losing it prevents decrypting previously encrypted enquiry notes and confidential messages.
- [ ] Configure Resend transactional email variables:
  - `EMAIL_API_KEY` (verified production Resend key)
  - `CLINIC_EMAIL` (monitored clinic coordinator inbox)
  - `EMAIL_FROM` (SPF + DKIM verified sender address matching your domain)
- [ ] Ensure `.env.local`, `.env`, and `/prisma/sqlite-export*.json` remain untracked and excluded from Git.

---

## 2. Database & PostgreSQL Cutover

- [ ] Provision managed PostgreSQL (`postgresql://...?sslmode=require`) and set `DATABASE_URL`.
- [ ] Apply the PostgreSQL schema & migrations:
  - Validate schema: `npx prisma validate --schema=prisma/schema.postgresql.prisma`
  - Deploy tables (`prisma/migrations-postgresql/0001_init/migration.sql` or `npx prisma db push --schema=prisma/schema.postgresql.prisma`)
  - Generate PostgreSQL Prisma Client: `npx prisma generate --schema=prisma/schema.postgresql.prisma`
- [ ] Run initial RBAC seed + bootstrap `SUPER_ADMIN` user using temporary env credentials (`SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`), then unset `SEED_ADMIN_PASSWORD` after verification.
- [ ] If migrating existing records from local SQLite, run `scripts/migrate-sqlite-to-postgres.js --export-json` -> `--import-json`, verify counts (`AppointmentEnquiry`, `ContactMessage`, `AdminUser`), and securely delete the JSON export file.

---

## 3. Staff Onboarding & Security Hygiene

- [ ] Sign into `/admin/login` as the bootstrap Super Admin over HTTPS.
- [ ] Verify the `ms_admin_session` cookie has `HttpOnly`, `SameSite=Lax`, and `Secure` attributes enabled in production.
- [ ] Provision individual staff accounts under `/admin/users` (separate logins for Dr. Stefanelli [`DOCTOR`], clinic coordinators [`COORDINATOR`], and administrative owner [`SUPER_ADMIN`]).
- [ ] Test brute-force lockout protection (`5` invalid attempts -> HTTP `429`) and immediately unlock/reset if needed via Super Admin.
- [ ] Confirm unauthenticated `GET /api/enquiries`, `GET /api/contact`, and `GET /api/admin/dashboard` all return HTTP `401`.
- [ ] Confirm HTTP security response headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`) are present on live HTTPS responses.

---

## 4. Transactional Email & Form Verification

- [ ] Submit one staging Consultation enquiry via `/consultation`:
  - Verify `201` response and `MS-CON-*` reference code displayed cleanly.
  - Confirm `CLINIC_CONSULTATION_ALERT` and bilingual `PATIENT_ACKNOWLEDGEMENT` show `SENT` under `/admin/settings/email`.
- [ ] Submit one staging Confidential Query via `/contact`:
  - Verify `MS-CFQ-*` reference code displayed cleanly.
  - Confirm `CLINIC_CONFIDENTIAL_ALERT` arrived at `CLINIC_EMAIL` **without** the full private message body included in the email.
  - Sign into `/admin/enquiries/confidential` and verify the full decrypted message renders correctly and read/unread toggling updates the dashboard badge.

---

## 5. Final Pre-Launch Automated Gate

- [ ] Run `npx tsc --noEmit` (zero TypeScript errors)
- [ ] Run `npm run build` (clean production build)
- [ ] Run `npm test` & `npm run test:crm` (passing)
- [ ] Remove any temporary QA test records or test staff accounts created during staging verification.
