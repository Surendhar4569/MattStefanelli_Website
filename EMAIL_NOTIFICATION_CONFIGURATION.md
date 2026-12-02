# Email Notification Configuration Guide

**Service Provider:** Resend HTTP API (`https://api.resend.com/emails`)  
**Implementation Module:** [lib/email.ts](file:///D:/MattStefanelli_Website/lib/email.ts)  
**Audit & Retry Store:** `EmailNotificationLog` Prisma model  

---

## 1. Required Environment Variables

Configure the following environment variables in `.env.local` (local staging) or your hosting provider's encrypted secrets manager (Vercel / Render / Fly / VPS). Never commit real API keys or credentials to Git.

```env
EMAIL_API_KEY="re_replace_with_your_resend_api_key"
CLINIC_EMAIL="clinic-inbox@example.com"
EMAIL_FROM="Dr. Matt Stefanelli Clinic <concierge@yourdomain.com>"
NEXT_PUBLIC_SITE_URL="https://www.yourdomain.com"
```

### Variable Descriptions

- `EMAIL_API_KEY`: Server-side Resend API key. When empty or left as a placeholder, email delivery cleanly short-circuits to status `SKIPPED_NOT_CONFIGURED` inside `EmailNotificationLog` without failing patient form submissions.
- `CLINIC_EMAIL`: Destination inbox for internal Clinic Consultation Alerts, Clinic Confidential Alerts, and General Contact Alerts.
- `EMAIL_FROM`: Verified sender identity configured in Resend (SPF + DKIM verified domain required for production deliverability). Defaults to `Dr. Matt Stefanelli Clinic <concierge@drmattstefanelli.com>` if omitted.
- `NEXT_PUBLIC_SITE_URL`: Canonical base URL used to build direct deep links in internal clinic alert emails (for example linking directly to `/admin/enquiries/consultations`).

---

## 2. Transactional Notification Events

| Event (`notificationType`) | Recipient (`recipientRole`) | Trigger | Dedupe Strategy (`dedupeKey`) | Sensitive Data Policy |
|---|---|---|---|---|
| `CLINIC_CONSULTATION_ALERT` | `CLINIC` | `POST /api/enquiries` | `clinic:consultation:<enquiryId>` | Contains reference code, patient name, procedure category, preferred date/format, and admin portal link. Medical notes body is kept brief/redacted or viewed inside portal. |
| `PATIENT_ACKNOWLEDGEMENT` | `PATIENT` | `POST /api/enquiries` or `POST /api/contact` | `patient:<type>:<recordId>` | Bilingual (`en` / `fr`) confirmation with unique reference code (`MS-CON-*`, `MS-CFQ-*`, `MS-MSG-*`) and clinic notice that appointment requests require coordinator verification. |
| `CLINIC_CONFIDENTIAL_ALERT` | `CLINIC` | `POST /api/contact` (`CONFIDENTIAL_QUERY`) | `clinic:confidential:<contactMessageId>` | **Full confidential message body is strictly omitted from the email.** Only the reference code, sender initials/email, subject category, and secure link to `/admin/enquiries/confidential` are sent. |
| `CLINIC_CONTACT_ALERT` | `CLINIC` | `POST /api/contact` (`GENERAL_CONTACT`) | `clinic:contact:<contactMessageId>` | Notifies clinic coordinator of a new general contact enquiry with portal link. |

---

## 3. Reliability, Retry & Deduplication Architecture

1. **Idempotent Deduplication:** Every email dispatch checks `EmailNotificationLog.dedupeKey` before calling Resend. If an existing log record already has `status = 'SENT'`, the dispatcher immediately returns `ALREADY_SENT` to prevent duplicate alerts or double patient confirmations.
2. **Transient Backoff Retries:** HTTP `429`, HTTP `5xx`, or network failures are marked `retryable: true` and retried automatically (up to `maxAttempts`) before updating the persisted status to `FAILED` with `errorMessage` and `attemptCount`.
3. **Database Resilience:** Public consultation and contact forms **never fail** if Resend rejects a request or times out. All failures are captured inside `EmailNotificationLog` and surfaced in two places:
   - The failed-delivery warning banner on `/admin/dashboard`.
   - The dedicated **Email Logs & Settings** page at `/admin/settings/email`, where a `SUPER_ADMIN` can inspect error messages and click **Retry Failed Send**.

---

## 4. Testing & Verification

- Automated tests in [scripts/crm-integration-tests.js](file:///D:/MattStefanelli_Website/scripts/crm-integration-tests.js) use `setEmailTransportForTest(...)` (and optional `EMAIL_API_URL_OVERRIDE` local mock transport) to verify:
  - Transient error -> automatic retry -> `SENT` (`attemptCount > 1`).
  - Duplicate `dedupeKey` prevention (`ALREADY_SENT`).
  - Permanent provider failure -> `EmailNotificationLog.status = 'FAILED'` while `AppointmentEnquiry` still saves and returns HTTP `201`.
  - Redaction guarantee confirming full confidential medical body does not appear in `CLINIC_CONFIDENTIAL_ALERT` HTML or text payloads.
- **No external emails** are ever transmitted while `EMAIL_API_KEY` is blank in `.env.local`.
