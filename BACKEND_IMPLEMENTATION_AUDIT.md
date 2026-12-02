# BACKEND & FORM SUBMISSION ARCHITECTURE AUDIT

**Project:** Dr. Matt Stefanelli Website (`D:\MattStefanelli_Website`)  
**Audit Date:** December 1, 2026  
**Mode:** Strict Read-Only Source Code & Configuration Inspection (Zero files modified outside this audit report; zero secrets exposed; zero tests altered; no Git actions taken)

---

## Executive Summary

This application is **not** frontend-only: it is a **Next.js 14 App Router full-stack monolith** combining React client components with Next.js Route Handlers (`app/api/*`) backed by **Prisma ORM** and a **local file-based SQLite database** ([prisma/dev.db](file:///D:/MattStefanelli_Website/prisma/dev.db)).

However, **several documented features exist only on paper** ([API_DOCUMENTATION.md](file:///D:/MattStefanelli_Website/API_DOCUMENTATION.md), [DATABASE_DOCUMENTATION.md](file:///D:/MattStefanelli_Website/DATABASE_DOCUMENTATION.md)) or in helper utilities and are **not wired up in the active application**:
1. **"Submit Confidential Query" and the General Contact Form are the exact same form and backend route** ([ContactFormClient.tsx](file:///D:/MattStefanelli_Website/components/contact/ContactFormClient.tsx) → `POST /api/contact`). Submissions are stored in plain text in SQLite without encryption or email delivery.
2. **Zero email sending is implemented anywhere** (no Nodemailer, SMTP, Resend, SendGrid, Mailgun, or EmailJS packages or functions exist). Neither clinicians, coordinators, nor patients receive automated emails.
3. **Zero admin UI or authentication routes exist** (`/admin` pages, `/api/auth/login`, `/api/auth/logout`, and route middleware do not exist). Although [lib/auth.ts](file:///D:/MattStefanelli_Website/lib/auth.ts) implements bcrypt/JWT utilities and `AdminUser` is seeded in SQLite, nothing in `app/` calls `lib/auth.ts`.
4. **Critical Data Exposure Vulnerability:** `GET /api/enquiries` in [app/api/enquiries/route.ts](file:///D:/MattStefanelli_Website/app/api/enquiries/route.ts) has **no authentication check** and publicly returns the 50 most recent patient `AppointmentEnquiry` rows (names, emails, phone numbers, WhatsApp numbers, treatment interests, preferred dates, and notes) to any unauthenticated caller.
5. **PostgreSQL is NOT connected:** [prisma/schema.prisma](file:///D:/MattStefanelli_Website/prisma/schema.prisma) hardcodes `provider = "sqlite"` and `url = "file:./dev.db"`. On serverless platforms (such as Vercel), local file SQLite persistence is ephemeral/read-only.

---

## Classification Legend

| Status Tag | Meaning |
|---|---|
| **FULLY IMPLEMENTED** | End-to-end implemented in active codebase and functional as built |
| **PARTIALLY IMPLEMENTED** | UI, database table, or helper exists, but critical wiring/security/workflow is missing |
| **NOT IMPLEMENTED** | Absent from `package.json`, `app/`, `components/`, and active runtime logic |
| **CONFIGURATION REQUIRED** | Code/env structure references or anticipates external setup not yet provisioned |
| **UNVERIFIED** | Runtime behavior in external hosting environment cannot be proven from local static inspection alone |

---

## 1. Existing Architecture & Backend Technology Stack

| Layer | Actual Implementation in Codebase | Status | Source References |
|---|---|---|---|
| Application Architecture | Next.js `14.2.18` App Router full-stack monolith (SSR/SSG pages + Node.js API Route Handlers); **no separate microservice or standalone Express/Fastify server** | **FULLY IMPLEMENTED** | [package.json](file:///D:/MattStefanelli_Website/package.json), [app/api/contact/route.ts](file:///D:/MattStefanelli_Website/app/api/contact/route.ts), [app/api/enquiries/route.ts](file:///D:/MattStefanelli_Website/app/api/enquiries/route.ts) |
| Language & Runtime | TypeScript `^5.6.3`, React `18.3.x`, Node.js API runtime | **FULLY IMPLEMENTED** | [package.json](file:///D:/MattStefanelli_Website/package.json), [tsconfig.json](file:///D:/MattStefanelli_Website/tsconfig.json) |
| ORM Layer | Prisma ORM (`@prisma/client` `^5.22.0`, `prisma` `^5.22.0`) via singleton `prisma` client | **FULLY IMPLEMENTED** | [lib/prisma.ts](file:///D:/MattStefanelli_Website/lib/prisma.ts) |
| Active Database Engine | Local **SQLite** file (`prisma/dev.db`) hardcoded in schema | **FULLY IMPLEMENTED** (Local Dev Only) | [prisma/schema.prisma](file:///D:/MattStefanelli_Website/prisma/schema.prisma#L3-L6) |
| PostgreSQL Support | Hardcoded SQLite (`url = "file:./dev.db"`) — PostgreSQL is **not** connected, not provisioned, and `DATABASE_URL` env var is ignored by `schema.prisma` | **NOT IMPLEMENTED** / **CONFIGURATION REQUIRED** | [prisma/schema.prisma](file:///D:/MattStefanelli_Website/prisma/schema.prisma#L3-L6), [DATABASE_DOCUMENTATION.md](file:///D:/MattStefanelli_Website/DATABASE_DOCUMENTATION.md#L80-L90) |
| Auth Helper Library | `bcryptjs` (`^2.4.3`) + `jsonwebtoken` (`^9.0.2`) implemented cleanly in `lib/auth.ts`, but **unused by any Next.js route or middleware** | **PARTIALLY IMPLEMENTED** | [lib/auth.ts](file:///D:/MattStefanelli_Website/lib/auth.ts) |
| Email Transport | Zero email packages installed or implemented | **NOT IMPLEMENTED** | [package.json](file:///D:/MattStefanelli_Website/package.json) |
| Admin Dashboard & Routing | Zero `app/admin/*` pages, zero `middleware.ts`, zero `/api/auth/*` handlers | **NOT IMPLEMENTED** | Workspace route tree (`app/`) |

---

## 2. Database Configuration Audit

### 2.1 Connection & Provider Reality
- [prisma/schema.prisma](file:///D:/MattStefanelli_Website/prisma/schema.prisma#L3-L6) specifies:
  - `provider = "sqlite"`
  - `url = "file:./dev.db"` (literal string, **not** `env("DATABASE_URL")`).
- `.env.local` defines `DATABASE_URL` with scheme `file:` (matching local SQLite).
- There is **no** `prisma/migrations/` directory; schema state on disk inside [prisma/dev.db](file:///D:/MattStefanelli_Website/prisma/dev.db) was pushed/seeded directly (e.g., via `prisma db push` and `node prisma/seed.js`).
- **Hosting Implication:** Local SQLite (`file:./dev.db`) works on persistent local disks or traditional stateful VPS hosts, **not** on serverless deployments (e.g., Vercel Functions), where filesystem writes fail in production or disappear across cold starts.

### 2.2 Schema Models & Verified Live SQLite Record Counts

Read-only verification against [prisma/dev.db](file:///D:/MattStefanelli_Website/prisma/dev.db) confirmed all 10 Prisma tables exist:

| Prisma Model | Verified Row Count | Key Fields | Notes / Gaps |
|---|---:|---|---|
| `AppointmentEnquiry` | 13 | `id` (cuid), `fullName`, `email`, `phone`, `whatsapp`, `country`, `preferredContactMethod`, `preferredLanguage`, `treatmentId`, `treatmentName`, `categorySlug`, `consultationType`, `preferredDate`, `preferredTime`, `message`, `photoUrl`, `consentAgreed`, `status`, `coordinatorNotes`, `createdAt`, `updatedAt` | `photoUrl` and `coordinatorNotes` exist in schema but are never populated or editable by any active API/UI; no relation to `AdminUser` (no admin assignment column); indexed on `[status]` and `[createdAt]`. |
| `ContactMessage` | 14 | `id` (cuid), `fullName`, `email`, `phone` (nullable), `subject`, `message`, `status` (default `"UNREAD"`), `createdAt` | **Missing:** `updatedAt`, `consentAgreed`, `coordinatorNotes`, `assignedTo` / `AdminUser` foreign key, and any retrieval/update routes (`GET`/`PATCH`/`DELETE`). |
| `AdminUser` | 1 | `id` (cuid), `email` (unique), `passwordHash`, `name`, `role` (`"SUPER_ADMIN"` / `"COORDINATOR"` / `"EDITOR"`), `createdAt`, `updatedAt` | Seeded in [prisma/seed.js](file:///D:/MattStefanelli_Website/prisma/seed.js#L11-L23); no login route uses it. |
| `AuditLog` | 0 | `id`, `action`, `entity`, `entityId`, `details`, `performedBy`, `user` relation (`AdminUser`), `createdAt` | Only relation in schema (`AuditLog.performedBy` → `AdminUser.id`), currently unused by any API route (`0` rows). |
| `Publication` | 14 | `id`, `year`, `title`, `authors`, `journal`, `volume`, `pmid`, `pubmedUrl`, `category`, `tags`, `doctorAffiliationNote` | Seeded catalog reference table (frontend publications page reads static JSON). |
| `TreatmentCategory` | 10 | `id`, `slug`, `name`, `nameFr`, `tagline`, `description`, `sortOrder` | Seeded catalog reference table. |
| `Treatment` | 66 | `id` (`${cat.slug}__${proc.id}`), `slug`, `categorySlug`, `title`, `titleFr`, `overview`, ..., `isApprovedByDoctor` | Queried by `POST /api/enquiries` via substring `id: { contains: treatmentId }`; frontend pages read [data/treatments.json](file:///D:/MattStefanelli_Website/data/treatments.json). |
| `PatientStory` | 2 | `patientName`, `patientLocation`, `procedureName`, `rating`, `reviewText`, `storyType`, `hasWrittenConsent`, `isApprovedForWeb`, `consentDocumentRef` | Queried only by `scripts/test-suite.js`; frontend renders curated text. |
| `ProfessionalMilestone` | 11 | `year`, `title`, `organization`, `location`, `category`, `description`, `isVerified` | Seeded reference table. |
| `WebsiteSetting` | 7 | `key` (unique), `value`, `description`, `updatedAt` | Seeded reference table. |

### 2.3 Data Retention & Deletion
- **NOT IMPLEMENTED:** There are zero scheduled cleanup tasks, zero retention timestamps/TTLs, zero anonymization jobs, and zero API endpoints for exporting or deleting `AppointmentEnquiry` or `ContactMessage` records upon patient request.

---

## 3. Book Consultation Workflow (`/book-consultation`)

- **Classification:** **PARTIALLY IMPLEMENTED** (Frontend + DB persistence work locally; email notification, admin review UI, and public `GET` protection are missing)

### End-to-End Execution Trace

1. **Page Entry:** [app/book-consultation/page.tsx](file:///D:/MattStefanelli_Website/app/book-consultation/page.tsx) (`BookConsultationPage`) renders `<ConsultationFormClient />`.
2. **Frontend Form Component:** `ConsultationFormClient` in [components/booking/ConsultationFormClient.tsx](file:///D:/MattStefanelli_Website/components/booking/ConsultationFormClient.tsx):
   - Populates treatment dropdown options from [data/treatments.json](file:///D:/MattStefanelli_Website/data/treatments.json) using short procedure `id` values (`p.id`, e.g., `facelift`).
   - Collects: `fullName`, `email`, `phone`, `whatsapp`, `country`, `preferredContactMethod`, `preferredLanguage`, `treatmentId`, `consultationType`, `preferredDate`, `preferredTime`, `message`, `consentAgreed`.
   - Note: Also renders a secondary link button (`href="/contact"`) labeled `"Submit Confidential Query"`.
   - `handleSubmit` checks `if (!formData.consentAgreed)` client-side before sending JSON.
3. **HTTP Request:** `fetch('/api/enquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData) })`.
4. **Backend Handler:** `POST` in [app/api/enquiries/route.ts](file:///D:/MattStefanelli_Website/app/api/enquiries/route.ts#L4-L86):
   - **Server-side Validation:** Checks only truthiness (`!fullName || !email || !phone` → HTTP `400`, and `!consentAgreed` → HTTP `400`). No string type enforcement, email regex, phone validation, enum whitelist, date validity check, or length limits exist (`fullName.trim()` would throw HTTP `500` if a non-string JSON type such as a number or array were posted).
   - **Treatment Resolution:** If `treatmentId` is provided, runs `prisma.treatment.findFirst({ where: { id: { contains: treatmentId } } })` (necessary because seeded `Treatment.id` is formatted `${cat.slug}__${proc.id}`). Falls back to `treatmentName = treatmentId || 'General Plastic Surgery Consultation'`, `categorySlug = 'general'`. Because `contains` is a substring match, overlapping short IDs could theoretically match unintended rows if not exact.
   - **Database Write:** Executes `prisma.appointmentEnquiry.create(...)`, persisting all submitted fields in SQLite table `AppointmentEnquiry` with `consentAgreed: true` and `status: 'PENDING_REVIEW'`.
   - **Notification Check:** **Zero emails, SMS, or WhatsApp webhooks are triggered server-side.**
5. **API Response & Frontend UI State:**
   - Server returns `201 Created`: `{ success: true, enquiryId: enquiry.id, message: 'Consultation enquiry successfully received and logged for coordinator review.' }`.
   - On `res.ok`, `ConsultationFormClient` renders `"Consultation Request Received"`, displays the selected format/language/contact method, and offers a manual external `"Message Concierge on WhatsApp"` button (`buildWhatsAppUrl` in [lib/whatsapp.ts](file:///D:/MattStefanelli_Website/lib/whatsapp.ts)).
6. **Appointment Confirmation Model:** **Manual only.** Both the pre-form `"Scheduling & Triage Policy"` notice and consent text state submitting does not create a confirmed calendar appointment; coordinator follow-up is manual—though currently no admin portal or email alert notifies the coordinator when a submission arrives.
7. **Admin Viewing:** **No admin UI exists** to view/manage enquiries, yet `GET /api/enquiries` exposes the latest 50 rows publicly without authentication.

---

## 4. "Submit Confidential Query" & General Contact Form Workflow (`/contact`)

- **Classification:** **PARTIALLY IMPLEMENTED** (Stored in SQLite, **CRITICAL BUG** in client error catch + missing PDPL consent & email alerts + **NO encryption at rest**)

### Important Finding: One Form, Two Labels
Across the entire website, **"Submit Confidential Query"** and the **General Contact Form** are **the same component and endpoint**:
- [app/contact/page.tsx](file:///D:/MattStefanelli_Website/app/contact/page.tsx) renders `<ContactFormClient />` ([components/contact/ContactFormClient.tsx](file:///D:/MattStefanelli_Website/components/contact/ContactFormClient.tsx)).
- Inside `ContactFormClient`, the form section heading is `"Send a Confidential Message"` and the primary submit button text is `"Submit Confidential Query"`. There is **no separate encrypted confidential query pipeline**.
- The `"Submit Confidential Query"` secondary button inside `ConsultationFormClient` (`/book-consultation`) simply navigates to `/contact`.

### End-to-End Execution Trace
1. **Frontend Inputs:** `fullName`, `email`, `phone` (HTML `required` on frontend, nullable on backend), `subject`, `message`.
2. **Missing PDPL Consent Mechanism:** Unlike `ConsultationFormClient`, `ContactFormClient` displays a passive footer line (`"Handled under UAE Federal Decree-Law No. 45 of 2021 (PDPL)"`) **without any consent checkbox or `consentAgreed` field**, and `ContactMessage` in Prisma has **no `consentAgreed` column**.
3. **HTTP Request:** `handleSubmit` calls `fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData) })`.
4. **Silent Failure / False Success Client Bug ([ContactFormClient.tsx](file:///D:/MattStefanelli_Website/components/contact/ContactFormClient.tsx#L28-L33)):**
   - If the server returns `400` or `500` (`!res.ok`), `setSubmitted(true)` is skipped and **no error message is shown** to the user (failing silently).
   - Conversely, if `fetch` throws a network failure, the `catch` block executes `setSubmitted(true)`, **falsely displaying `"Message Received"` to the visitor even though zero data reached the backend.**
5. **Backend Handler (`POST` in [app/api/contact/route.ts](file:///D:/MattStefanelli_Website/app/api/contact/route.ts#L4-L38)):**
   - Validates only `!fullName || !email || !subject || !message` → returns HTTP `400`. No type checks, email format validation, length caps, or XSS sanitization.
   - Saves a **plain-text** record into SQLite `ContactMessage` (`status: 'UNREAD'`).
   - Returns `201 Created`: `{ success: true, messageId: contactMsg.id }`.
6. **Confidentiality, Notifications & Access Reality:**
   - **Sent to an email address?** **NO.** Despite UI text (`"Your message has been forwarded to the practice coordinator"`), zero email or webhook dispatch occurs. Doctor and coordinator do **not** automatically receive the message.
   - **Accessible in admin panel?** **NO.** There is no admin UI and no `GET /api/contact` route. Currently, the only way to inspect `ContactMessage` records is direct local shell/database access to `prisma/dev.db`.
   - **Encrypted at rest?** **NO.** Messages sit unencrypted in SQLite columns.
   - **Exposed publicly?** `ContactMessage` is **not** exposed via an API `GET` handler (unlike `AppointmentEnquiry` on `GET /api/enquiries`). However, database errors log raw exception objects via `console.error('Contact API Error:', error)`.

---

## 5. Email Notification Audit

Searched `package.json`, `.env.example`, `.env.local`, `app/`, `components/`, `lib/`, `prisma/`, and `scripts/` for `nodemailer`, `smtp`, `emailjs`, `resend`, `sendgrid`, `mailgun`, `sendMail`, and `transporter`:

| Requirement | Actual Code Status | Classification | Notes |
|---|---|---|---|
| Email Provider Configured | None (no SMTP, Resend, SendGrid, Mailgun, Nodemailer, or EmailJS packages or env vars present) | **NOT IMPLEMENTED** | Only `CLINIC_EMAIL` exists in `.env.example` / `.env.local`, and it is **never imported or read anywhere in application runtime code** |
| Email Sending Functionality | Zero transport/dispatch functions exist | **NOT IMPLEMENTED** | UI copy implies messages are "forwarded" or reviewed, creating a critical operational gap |
| Error Handling on Email Failure | Non-existent | **NOT IMPLEMENTED** | N/A |
| Administrator / Coordinator Alert | None triggered on `POST /api/enquiries` or `POST /api/contact` | **NOT IMPLEMENTED** | Enquiries accumulate silently in local SQLite |
| Patient Acknowledgement Email | None sent | **NOT IMPLEMENTED** | Only on-screen UI confirmation + optional manual WhatsApp link |
| Email Templates (HTML / Text / EN-FR) | None exist | **NOT IMPLEMENTED** | — |

---

## 6. Admin Management Audit

While [API_DOCUMENTATION.md](file:///D:/MattStefanelli_Website/API_DOCUMENTATION.md) documents `POST /api/auth/login` and `POST /api/auth/logout`, inspection of the filesystem confirms **zero administrative endpoints or pages exist**:

| Feature | Existing Code / Artifacts | Classification | Details |
|---|---|---|---|
| Admin Login UI (`/admin`) | None | **NOT IMPLEMENTED** | No `app/admin` folder exists |
| Auth Endpoints (`/api/auth/*`) | None | **NOT IMPLEMENTED** | Documented in `API_DOCUMENTATION.md` only; handlers do not exist in `app/api/` |
| Password Hashing & JWT Helpers | `hashPassword`, `verifyPassword`, `createToken`, `verifyToken` exist in [lib/auth.ts](file:///D:/MattStefanelli_Website/lib/auth.ts) + `AdminUser` seeded in [prisma/seed.js](file:///D:/MattStefanelli_Website/prisma/seed.js) | **PARTIALLY IMPLEMENTED** | Helpers work in unit script [scripts/test-suite.js](file:///D:/MattStefanelli_Website/scripts/test-suite.js) (`SUPER_ADMIN` seeded cleanly with bcrypt), but never invoked by Next.js runtime |
| Enquiry Listing (`AppointmentEnquiry`) | `GET /api/enquiries` exists | **PARTIALLY IMPLEMENTED** (Insecure) | Returns top 50 rows without authentication, pagination controls, filtering, or admin check |
| Contact Message Listing (`ContactMessage`) | None | **NOT IMPLEMENTED** | No `GET /api/contact` route exists |
| Enquiry / Message Details & Status Updates | None | **NOT IMPLEMENTED** | No `GET /api/enquiries/[id]`, `PATCH`, or `DELETE` handlers exist to change `PENDING_REVIEW` → `CONTACTED`/`SCHEDULED` or `UNREAD` → `REPLIED` |
| Coordinator Notes & Admin Assignment | Columns exist on `AppointmentEnquiry` (`coordinatorNotes`), absent on `ContactMessage` | **PARTIALLY IMPLEMENTED** / **NOT IMPLEMENTED** | No UI or API populates `coordinatorNotes`, and neither enquiry table has an `adminUserId` / assignment relation |
| Appointment Scheduling / Calendar Sync | Manual triage policy only | **NOT IMPLEMENTED** | No calendar integration or automated slot engine |
| Confidential Query Management | None | **NOT IMPLEMENTED** | No UI or workflow to decrypt, view, assign, or resolve `ContactMessage` rows |

---

## 7. Security Audit

| Control Area | Actual Implementation & Observed Risks | Classification | Source Evidence |
|---|---|---|---|
| **Authorization (`GET /api/enquiries`)** | **CRITICAL:** Unauthenticated `GET` handler returns full patient PII (`fullName`, `email`, `phone`, `whatsapp`, `message`, `preferredDate`, `coordinatorNotes`) up to 50 records to anyone on the web. | **NOT IMPLEMENTED** (Severe Exposure) | [app/api/enquiries/route.ts](file:///D:/MattStefanelli_Website/app/api/enquiries/route.ts#L88-L98) |
| **Authentication & Route Protection** | No `middleware.ts`, no session cookie verification (`admin_token` referenced in docs does not exist in code), `lib/auth.ts` uses an insecure hardcoded fallback `JWT_SECRET` (`'stefanelli-medical-secure-key-2026-dubai'`) matching `.env.example`. | **NOT IMPLEMENTED** / Weak Secret Fallback | [lib/auth.ts](file:///D:/MattStefanelli_Website/lib/auth.ts#L4), [.env.example](file:///D:/MattStefanelli_Website/.env.example#L7) |
| **Server-Side Input Validation** | Presence-only checks (`!fullName || ...`); no schema validation (Zod/Valibot), no email syntax check, no string length ceilings (large payload DoS risk), no enum checks, and `.trim()` crashes with HTTP `500` if non-string values are sent. | **PARTIALLY IMPLEMENTED** (Minimal) | [app/api/contact/route.ts](file:///D:/MattStefanelli_Website/app/api/contact/route.ts#L7-L24), [app/api/enquiries/route.ts](file:///D:/MattStefanelli_Website/app/api/enquiries/route.ts#L23-L35) |
| **Rate Limiting & Bot / Spam Protection** | No IP rate limiting, no CAPTCHA/Turnstile, and no honeypot fields on either public `POST` endpoint; open to automated form spam & DB flooding. | **NOT IMPLEMENTED** | [app/api/contact/route.ts](file:///D:/MattStefanelli_Website/app/api/contact/route.ts), [app/api/enquiries/route.ts](file:///D:/MattStefanelli_Website/app/api/enquiries/route.ts) |
| **CSRF Protection** | Relies implicitly on JSON `Content-Type` (`req.json()`), with no Origin/Referer checks or CSRF tokens. Even cross-origin `fetch` or credentialed calls (once cookies exist) have no explicit CSRF protection. | **NOT IMPLEMENTED** | Both `app/api/*/route.ts` |
| **SQL Injection Protection** | Prisma ORM parameterized queries (`create`, `findFirst`, `findMany`) prevent standard SQL injection on active routes. Raw SQL (`$queryRawUnsafe`) does not appear in `app/`, `components/`, or `lib/`. | **FULLY IMPLEMENTED** | [app/api/contact/route.ts](file:///D:/MattStefanelli_Website/app/api/contact/route.ts), [app/api/enquiries/route.ts](file:///D:/MattStefanelli_Website/app/api/enquiries/route.ts) |
| **Environment Variable Handling** | `.env.local` is gitignored (verified in `.gitignore`); `JWT_SECRET` has identical fallback secret literal committed in `lib/auth.ts` and `.env.example`; [prisma/seed.js](file:///D:/MattStefanelli_Website/prisma/seed.js#L12-L17) commits default admin credentials (`admin@drstefanelli.com` / default password literal) in source code. | **PARTIALLY IMPLEMENTED** (Risky Defaults Committed) | [lib/auth.ts](file:///D:/MattStefanelli_Website/lib/auth.ts#L4), [prisma/seed.js](file:///D:/MattStefanelli_Website/prisma/seed.js#L12-L17), [.env.example](file:///D:/MattStefanelli_Website/.env.example) |
| **Logging & Sensitive Data** | API catch blocks call `console.error('Contact API Error:', error)` / `console.error('Enquiry API Error:', error)` (raw error logging); [lib/prisma.ts](file:///D:/MattStefanelli_Website/lib/prisma.ts#L8) logs `['query', 'error', 'warn']` in development. No redaction wrapper exists. | **PARTIALLY IMPLEMENTED** | [lib/prisma.ts](file:///D:/MattStefanelli_Website/lib/prisma.ts#L8), [app/api/contact/route.ts](file:///D:/MattStefanelli_Website/app/api/contact/route.ts#L32) |
| **HTTPS & Security Headers** | [next.config.js](file:///D:/MattStefanelli_Website/next.config.js) configures CSP only for image-optimized SVG assets; **no HTTP security headers** (`Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`, global `Content-Security-Policy`) are configured in code. HTTPS depends entirely on upstream hosting/proxy. | **CONFIGURATION REQUIRED** / **NOT IMPLEMENTED** | [next.config.js](file:///D:/MattStefanelli_Website/next.config.js) |
| **Database Access Restrictions & Encryption** | SQLite file [prisma/dev.db](file:///D:/MattStefanelli_Website/prisma/dev.db) resides unencrypted on local filesystem with no row-level security, field-level encryption for medical/confidential queries, or network DB firewall roles. | **NOT IMPLEMENTED** | [prisma/schema.prisma](file:///D:/MattStefanelli_Website/prisma/schema.prisma) |
| **UAE PDPL Consent & Governance** | Legal policy pages exist ([app/privacy-policy/page.tsx](file:///D:/MattStefanelli_Website/app/privacy-policy/page.tsx), [app/consent/page.tsx](file:///D:/MattStefanelli_Website/app/consent/page.tsx)) and Book Consultation requires `consentAgreed: true` (`400` enforced on server). **Gaps:** Contact / Confidential Query form has **no consent checkbox**, data subjects have no self-service/API deletion/export endpoint, no DPO sign-off finalized, and `GET /api/enquiries` exposes PII publicly. | **PARTIALLY IMPLEMENTED** | [components/booking/ConsultationFormClient.tsx](file:///D:/MattStefanelli_Website/components/booking/ConsultationFormClient.tsx#L415-L429), [components/contact/ContactFormClient.tsx](file:///D:/MattStefanelli_Website/components/contact/ContactFormClient.tsx#L171-L174), [app/privacy-policy/page.tsx](file:///D:/MattStefanelli_Website/app/privacy-policy/page.tsx#L56-L58) |

---

## 8. Complete Inventory of Existing API Endpoints

| Method & Path | Implemented File | Auth Required | Current Behavior | Classification |
|---|---|---|---|---|
| `POST /api/contact` | [app/api/contact/route.ts](file:///D:/MattStefanelli_Website/app/api/contact/route.ts) | None (Public) | Creates `ContactMessage` in SQLite (`status: 'UNREAD'`), returns `{ success: true, messageId }` (`201`). Sends zero emails. | **PARTIALLY IMPLEMENTED** |
| `POST /api/enquiries` | [app/api/enquiries/route.ts](file:///D:/MattStefanelli_Website/app/api/enquiries/route.ts) | None (Public) | Checks `fullName`/`email`/`phone`/`consentAgreed`, resolves treatment title via substring match, creates `AppointmentEnquiry` (`status: 'PENDING_REVIEW'`), returns `{ success: true, enquiryId, message }` (`201`). Sends zero emails. | **PARTIALLY IMPLEMENTED** |
| `GET /api/enquiries` | [app/api/enquiries/route.ts](file:///D:/MattStefanelli_Website/app/api/enquiries/route.ts) | **NONE (CRITICAL FLAW)** | Returns latest 50 `AppointmentEnquiry` records with all patient PII publicly (`200`). | **PARTIALLY IMPLEMENTED** (Unsecured PII leak) |
| `POST /api/auth/login` | — | — | Documented in [API_DOCUMENTATION.md](file:///D:/MattStefanelli_Website/API_DOCUMENTATION.md), **missing from codebase**. | **NOT IMPLEMENTED** |
| `POST /api/auth/logout` | — | — | Documented in [API_DOCUMENTATION.md](file:///D:/MattStefanelli_Website/API_DOCUMENTATION.md), **missing from codebase**. | **NOT IMPLEMENTED** |
| `/api/enquiries/[id]`, `/api/contact/*` (`GET`/`PATCH`/`DELETE`) | — | — | Absent from codebase. | **NOT IMPLEMENTED** |

---

## 9. Environment Variable Requirements (Observed Keys Only — Values Redacted)

| Variable Name | Present in `.env.example` | Present in `.env.local` | Actually Read by Active App Code? | Purpose / Finding |
|---|---|---|---|---|
| `NODE_ENV` | Yes | Yes | Implicit (Next.js & [lib/prisma.ts](file:///D:/MattStefanelli_Website/lib/prisma.ts)) | Controls Prisma dev query logging vs. error-only production logging |
| `PORT` | Yes | Yes | Implicit / CLI only | Server port reference (`3000`) |
| `NEXT_PUBLIC_SITE_URL` | Yes | Yes | Checked (`app/layout` / `lib/seo.ts` fallback) | Canonical base URL configuration |
| `JWT_SECRET` | Yes | Yes | Read in [lib/auth.ts](file:///D:/MattStefanelli_Website/lib/auth.ts) (file unused by app routes) | Has hardcoded insecure fallback string inside `lib/auth.ts` |
| `DATABASE_URL` | Yes | Yes (`file:` scheme) | **NO** (`schema.prisma` hardcodes `"file:./dev.db"`) | **CONFIGURATION REQUIRED** to migrate to PostgreSQL or env-driven URLs |
| `CLINIC_PHONE` | Yes | Yes | **NO** | Defined in env files only; unused by `app/` |
| `CLINIC_WHATSAPP` | Yes | Yes | **NO** | Hardcoded in [lib/whatsapp.ts](file:///D:/MattStefanelli_Website/lib/whatsapp.ts) (`'971522100080'`) rather than env-driven |
| `CLINIC_EMAIL` | Yes | Yes | **NO** | Defined in env files only; email sending not implemented |
| Email / SMTP / Provider Keys (`RESEND_API_KEY`, `SMTP_HOST`, etc.) | **No** | **No** | **NO** | Completely absent — **CONFIGURATION REQUIRED** & **NOT IMPLEMENTED** |

---

## 10. Consolidated Gap & Priority Matrix (Missing or Incomplete Functionality)

1. **CRITICAL SECURITY FIX NEEDED — Protect or Remove Public `GET /api/enquiries`:** Currently exposes stored patient consultation submissions without authentication.
2. **CRITICAL FEATURE GAP — No Email / Coordinator Notification Pipeline:** Enquiries (`AppointmentEnquiry`) and confidential queries (`ContactMessage`) sit silently in local `dev.db` without alerting Dr. Stefanelli, the practice coordinator, or the patient.
3. **CRITICAL HOSTING GAP — Local SQLite Hardcoded (`file:./dev.db`):** Incompatible with serverless production hosting (such as Vercel); requires managed PostgreSQL (`env("DATABASE_URL")`) + formal Prisma migrations before live traffic.
4. **DATA INTEGRITY / UX BUG — `ContactFormClient.tsx` Silent Failure & False Success:** Network catches trigger `setSubmitted(true)` falsely claiming success, while HTTP `400`/`500` responses fail silently with no visible error message.
5. **MISSING ADMIN & AUTHENTICATION LAYER:** `POST /api/auth/login`, `POST /api/auth/logout`, `middleware.ts`, `/admin` portal, coordinator status/note updates (`PATCH`), and `AuditLog` writes are not built yet (only `lib/auth.ts` + seeded `AdminUser` exist).
6. **PDPL & ENCRYPTION GAPS:** Missing explicit consent checkbox & `consentAgreed` storage on `/contact`, missing field-level encryption at rest for sensitive clinical messages, missing rate limiting / CAPTCHA anti-spam protection, hardcoded default password in [prisma/seed.js](file:///D:/MattStefanelli_Website/prisma/seed.js), and hardcoded `JWT_SECRET` fallback in [lib/auth.ts](file:///D:/MattStefanelli_Website/lib/auth.ts).
