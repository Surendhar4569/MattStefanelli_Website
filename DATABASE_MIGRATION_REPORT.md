# Database Migration Report (PostgreSQL Cutover)

**ORM:** Prisma `5.22.0`  
**Active Schema:** [prisma/schema.prisma](file:///D:/MattStefanelli_Website/prisma/schema.prisma) (`provider = "postgresql"`, `url = env("DATABASE_URL")`)  
**PostgreSQL DDL Migration:** [0001_init/migration.sql](file:///D:/MattStefanelli_Website/prisma/migrations/0001_init/migration.sql) + [migration_lock.toml](file:///D:/MattStefanelli_Website/prisma/migrations/migration_lock.toml)  
**Snapshot Importer Script:** [scripts/import-postgres-snapshot.js](file:///D:/MattStefanelli_Website/scripts/import-postgres-snapshot.js)  

---

## 1. SQLite Removal & PostgreSQL Consolidation

SQLite has been completely removed from the project runtime and schema configuration:

- Deleted `prisma/dev.db` from the workspace after exporting a full backup snapshot (`13` consultation enquiries, `14` contact messages, `1` admin user) to the local scratch directory (`legacy-sqlite-export.json`).
- Promoted PostgreSQL as the sole database provider inside [prisma/schema.prisma](file:///D:/MattStefanelli_Website/prisma/schema.prisma) and regenerated Prisma Client (`npx prisma generate`).
- Consolidated the PostgreSQL migration files into the standard Prisma path (`prisma/migrations/0001_init/migration.sql` + `prisma/migrations/migration_lock.toml`).
- Removed the redundant secondary schema (`prisma/schema.postgresql.prisma`) and `scripts/migrate-sqlite-to-postgres.js`, replacing it with [import-postgres-snapshot.js](file:///D:/MattStefanelli_Website/scripts/import-postgres-snapshot.js).
- Updated [.env.local](file:///D:/MattStefanelli_Website/.env.local) and [.env.example](file:///D:/MattStefanelli_Website/.env.example) with placeholder local PostgreSQL credentials ready to be replaced with your live database credentials.

---

## 2. Schema Models (PostgreSQL)

The schema covers 18 relational models:
- **RBAC & Staff:** `Role`, `Permission`, `RolePermission`, `AdminUser`
- **Enquiry Intake & Triage:** `AppointmentEnquiry`, `ContactMessage`, `EnquiryAssignment`, `EnquiryNote`, `FollowUp`, `ConsultationAppointment`
- **Governance & Observability:** `EmailNotificationLog`, `AuditLog`
- **Editorial Content:** `Publication`, `TreatmentCategory`, `Treatment`, `PatientStory`, `ProfessionalMilestone`, `WebsiteSetting`

---

## 3. Completing Local PostgreSQL Connection

Once you provide your actual local PostgreSQL username, password, host, port, and database name in `.env.local`:

```powershell
# 1. Apply migrations (or push schema)
npx prisma migrate deploy
# or: npx prisma db push

# 2. Seed RBAC roles, permissions & editorial catalog
npm run prisma:seed

# 3. (Optional) Import the preserved legacy records from scratch backup
node scripts/import-postgres-snapshot.js "C:\Users\raven\.gemini\antigravity\brain\683ed978-4856-4da6-bec7-dc8746da58a8\scratch\legacy-sqlite-export.json"

# 4. Run full database & CRM test verification
npm test
npm run test:crm
```
