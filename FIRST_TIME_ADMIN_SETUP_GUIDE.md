# First-Time Super Admin Setup Guide

**Module:** One-Time Initial Super Admin Initialization (`/admin/setup`)  
**Database Lock:** `SystemSetupState` (`id = "primary"`) + `SetupToken` (`tokenHash` SHA-256)  

---

## 1. Security Model Overview

No permanent default passwords or pre-seeded administrator accounts exist in the application codebase or database seed script. When the system is deployed cleanly to an empty database (`SUPER_ADMIN` count = `0`, `SystemSetupState.isInitialized = false`), the authorized clinic owner creates the sole initial `SUPER_ADMIN` independently using a cryptographically random, single-use **One-Time Setup Token**.

Once completed, `/admin/setup` and `POST /api/admin/setup` close permanently at the database transaction level.

---

## 2. Step 1 — Developer Generates & Delivers the One-Time Setup Token

1. Ensure PostgreSQL is running and migrations/schema are applied (`npx prisma migrate deploy` and `npm run prisma:seed`).
2. From the server or secure deployment environment (never commit tokens to Git), run:

   ```bash
   npm run admin:setup-token -- "Clinic Lead Initial Setup"
   ```

3. What this script ([generate-setup-token.js](file:///D:/MattStefanelli_Website/scripts/generate-setup-token.js)) performs:
   - Verifies that `SystemSetupState.isInitialized` is `false` and `0` `SUPER_ADMIN` users exist (refuses execution if already initialized).
   - Generates a random 256-bit hex token (`crypto.randomBytes(32).toString('hex')`).
   - Stores **only its SHA-256 digest** inside `SetupToken` with a `24`-hour expiry window and revokes any earlier unused setup tokens.
   - Prints the plaintext token **once** to the operator's terminal and logs `SETUP_TOKEN_ISSUED` to `AuditLog` (without storing the plaintext token).
4. **Delivery Rule:** Deliver the token to the clinic's authorized Super Admin exclusively through an end-to-end encrypted channel (e.g., Signal/WhatsApp verified out-of-band or encrypted password share). **Never** append the token to a URL query parameter (`?token=...`) or paste it into public tickets or emails alongside the setup link.

*(Alternative headless provisioning option: generate a SHA-256 hash offline and inject `ADMIN_SETUP_TOKEN_HASH` in server environment variables solely during initial setup; consuming it records `usedAt` in `SetupToken` so it works once only, after which the variable should be removed.)*

---

## 3. Step 2 — Clinic Initializes the First Super Admin (`/admin/setup`)

1. Open `https://<your-domain>/admin/setup` (or `http://localhost:3000/admin/setup` locally).
2. Enter:
   - **Full Name** (e.g., clinic medical director or owner)
   - **Administrator Email Address** (normalized lowercase, must be unique)
   - **Create Strong Password** (minimum `10` characters including uppercase, lowercase, number, and symbol; live strength meter and show/hide toggle included)
   - **Confirm Password**
   - **One-Time Setup Authorization Token** (paste the 64-character token received securely)
3. Click **Initialize First Super Admin**.
4. Inside a `Serializable` Prisma database transaction (`app/api/admin/setup/route.ts`), the server:
   - Atomically claims the `SystemSetupState` lock (`isInitialized: false -> true`). Two concurrent requests cannot both succeed.
   - Validates and marks the `SetupToken` consumed (`usedAt`, `usedByEmail`) via constant-time hash comparison.
   - Hashes the password using `bcryptjs` (cost factor `12`).
   - Creates the `SUPER_ADMIN` user (`isActive: true`), binds `initializedByUserId`, writes `INITIAL_SUPER_ADMIN_CREATED` to `AuditLog`, and redirects to `/admin/login`.

---

## 4. Post-Setup Closure

Any subsequent visit or API `POST` to `/admin/setup` or `/api/admin/setup` returns HTTP `403`/`409` (`Initial setup has already been completed and is permanently disabled`), even if a second token is attempted. All future staff must be invited from `/admin/users` by an active Super Admin.
