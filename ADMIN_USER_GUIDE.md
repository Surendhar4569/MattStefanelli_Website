# Clinic Admin & CRM User Guide

**Portal URL:** `/admin/login`  
**Roles Supported:** Super Admin (`SUPER_ADMIN`), Clinic Coordinator (`COORDINATOR`), Doctor (`DOCTOR`)  

---

## 1. Signing In & Navigation

1. Navigate to `/admin/login`.
2. Enter your clinic staff email address and password.
   - Note: After `5` failed attempts, login is locked for `15` minutes for account safety. Contact a Super Admin if you need an immediate unlock or password reset.
3. Once authenticated, the left sidebar groups tools according to your role permissions:
   - **Overview:** `Dashboard`
   - **Patient Intake:** `All Enquiries`, `Consultations` (`/admin/enquiries/consultations`), `Confidential Queries`, `General Contact`
   - **Clinical Operations:** `Schedule` (`/admin/consultations`), `Follow-Ups` (`/admin/follow-ups`)
   - **Administration** *(Super Admin)*: `Staff Users`, `Roles & Permissions`, `Email & Notifications`, `Audit Logs`
4. Use **Sign Out** in the bottom-left footer when stepping away from a shared clinic workstation. Sessions automatically expire after `8` hours.

---

## 2. Dashboard Overview (`/admin/dashboard`)

- **Top KPI Cards:** Live totals for total enquiries, open consultations (`NEW` / `UNDER_REVIEW`), unread confidential queries, and scheduled consultation appointments.
- **Attention Banners:**
  - **Overdue Follow-Ups:** Direct link to `/admin/follow-ups` when any follow-up passes its due date while `PENDING`.
  - **Email Delivery Alert:** Warns Super Admins when transactional email alerts enter `FAILED` status so they can inspect or retry them under **Email & Notifications**.
- **14-Day Activity Chart:** Shows daily submission volume across consultations and messages.

---

## 3. Managing Consultation Requests (`/admin/enquiries/consultations`)

1. **Search & Filter:** Filter by patient name/reference (`MS-CON-*`), status (`NEW`, `UNDER_REVIEW`, `AWAITING_PATIENT`, `CONSULTATION_SCHEDULED`, `CONSULTATION_COMPLETED`, `FOLLOW_UP_NEEDED`, `CLOSED`, `ARCHIVED`), priority, or assigned staff member.
2. **Inspecting a Request:** Click a row to open the right-hand clinical detail drawer:
   - **Patient Preferred Window vs. Verified Appointment:** Patient-submitted dates are displayed strictly as *Requested Preferences*. Submitting the online form never guarantees a clinic slot.
   - **Updating Status & Assigning Staff:** Select the next workflow status, assign a Doctor or Coordinator, and save.
   - **Recording Notes:**
     - Choose **Internal Coordinator Note** (`INTERNAL`) for scheduling logistics, passport/travel notes, or administrative updates.
     - Doctors and Super Admins may add **Confidential Clinical Note** (`CLINICAL`) for medical observations.
   - **Scheduling a Verified Consultation Slot:** Enter the confirmed date/time (`CONFIRMED`), format (`IN_PERSON` at FMC Medical Center, Villa 5, Al Wasl Road or `VIDEO`), and location. The confirmed appointment then appears in **Schedule** (`/admin/consultations`).
   - **Creating a Follow-Up Task:** Set a follow-up subject, due date/time, and assignee to add it to **Follow-Ups**.

---

## 4. Handling Confidential Queries & Contact Messages

- **Confidential Queries (`/admin/enquiries/confidential`):**
  - Displays high-privacy patient messages (`MS-CFQ-*`). Because full confidential message text is excluded from alert emails for patient discretion, always open the record inside this portal to review the decrypted inquiry.
  - Toggle **Mark Read / Unread**, update workflow status (`NEW`, `IN_REVIEW`, `REPLIED`, `RESOLVED`, `ARCHIVED`), assign to Dr. Stefanelli or a coordinator, and log follow-up tasks or internal notes.
- **General Contact (`/admin/enquiries/contact`):**
  - Handles administrative, media, and general clinic inquiries (`MS-MSG-*`) with the same triage tools.

---

## 5. Schedule & Follow-Up Operations

- **Consultation Schedule (`/admin/consultations`):** Filter upcoming `CONFIRMED`, `COMPLETED`, `CANCELLED`, or `NO_SHOW` visits and update attendance outcomes in one click.
- **Follow-Ups (`/admin/follow-ups`):** Track pending callbacks, mark tasks completed once the patient has been contacted, or cancel redundant reminders.

---

## 6. Super Admin Controls (`/admin/users`, `/admin/roles`, `/admin/settings/email`, `/admin/audit-logs`)

- **Staff Users:** Create new staff accounts (`DOCTOR`, `COORDINATOR`, `SUPER_ADMIN`), reset passwords, unlock locked accounts, or immediately deactivate departing staff (`isActive = false` revokes active sessions immediately).
- **Roles & Permissions:** Inspect the read-only capability matrix mapping the 18 permissions across clinic roles.
- **Email & Notifications:** Verify Resend API key configuration status (masked), clinic inbox target, and per-event delivery history (`SENT`, `FAILED`, `SKIPPED_NOT_CONFIGURED`). Click **Retry** on any `FAILED` notification once provider credentials are active.
- **Audit Logs:** Review timestamped login events, failed lockouts, role updates, enquiry assignments, and scheduling actions with source IP metadata.
