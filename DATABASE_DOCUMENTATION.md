# Database Documentation & Data Models
## Dr. Matt Stefanelli — Premium Medical Platform

---

## 1. Relational Topology & Schema Design

The persistence tier is built using **Prisma ORM**.
- **Local Development**: SQLite (`file:./dev.db`) for zero-dependency execution and instantaneous testing.
- **Production Deployment**: PostgreSQL on AWS RDS, Supabase, or Railway via environment variable `DATABASE_URL`.

---

## 2. Table Specifications

### 2.1 `AdminUser`
Stores authorized clinical coordinators and system administrators.
- `id` (String, Primary Key, cuid)
- `email` (String, Unique)
- `passwordHash` (String, bcrypt 12-round salt)
- `name` (String)
- `role` (String: `SUPER_ADMIN`, `COORDINATOR`, `EDITOR`)
- `createdAt` / `updatedAt` (DateTime)

### 2.2 `AppointmentEnquiry`
Stores all consultation booking enquiries submitted by prospective patients.
- `id` (String, Primary Key, cuid)
- `fullName` (String)
- `email` (String)
- `phone` (String)
- `whatsapp` (String, Optional)
- `country` (String, Default: "United Arab Emirates")
- `preferredContactMethod` (String: "WhatsApp", "Email", "Phone")
- `preferredLanguage` (String: "en", "fr")
- `treatmentId` (String, Optional)
- `treatmentName` (String)
- `categorySlug` (String)
- `consultationType` (String: `IN_PERSON_DUBAI`, `ONLINE_VIDEO`)
- `preferredDate` (String, Optional)
- `preferredTime` (String, Optional)
- `message` (String, Optional)
- `photoUrl` (String, Optional — stored in protected unlisted directory)
- `consentAgreed` (Boolean, Default: true)
- `status` (String: `PENDING_REVIEW`, `CONTACTED`, `SCHEDULED`, `COMPLETED`, `CANCELLED`)
- `coordinatorNotes` (String, Optional)
- `createdAt` / `updatedAt` (DateTime)

### 2.3 `Publication`
Holds all 14 scientific peer-reviewed papers.
- `id` (String, Primary Key)
- `year` (Int)
- `title` (String)
- `authors` (String)
- `journal` (String)
- `volume` (String, Optional)
- `pmid` (String, Unique)
- `pubmedUrl` (String)
- `category` (String)
- `tags` (String, JSON stringified)
- `doctorAffiliationNote` (String, Optional)

### 2.4 `TreatmentCategory` & `Treatment`
Houses the complete 10-category catalogue and 48+ individual surgical/aesthetic procedures.
- `id`, `slug`, `title`, `titleFr`, `overview`, `addresses`, `candidate`, `consultationProcess`, `recovery`, `risks`, `faqJson`, `isApprovedByDoctor`

### 2.5 `PatientStory`
Manages patient reviews and case transformations with mandatory consent records.
- `id` (String, Primary Key, cuid)
- `patientName`, `patientLocation`, `procedureName`, `procedureSlug`, `rating`, `reviewText`, `storyType`, `hasWrittenConsent`, `isApprovedForWeb`, `reviewDate`

### 2.6 `ProfessionalMilestone`
Chronological milestones from 2005 to 2026.
- `id`, `year`, `title`, `organization`, `location`, `category`, `description`, `isVerified`

### 2.7 `WebsiteSetting` & `AuditLog`
Configurable clinic phone, hours, and addresses; system audit trail for admin actions.

---

## 3. Migration to Production PostgreSQL

To switch from SQLite to PostgreSQL:
1. Update `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
2. Set your environment variable:
   `DATABASE_URL="postgresql://user:password@host:5432/drstefanelli_db?schema=public"`
3. Run migrations and seed:
   ```bash
   npx prisma migrate deploy
   node prisma/seed.js
   ```
