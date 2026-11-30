# Deployment & Hosting Guide
## Dr. Matt Stefanelli — Premium Medical Platform

---

## 1. Hosting Architecture Overview

The application is structured for production deployment on modern cloud platforms:
- **Frontend & Edge Tier**: Vercel or AWS Amplify (SSR, ISR, and dynamic Next.js App Router).
- **Database Tier**: Managed PostgreSQL (Supabase, Neon, AWS RDS, or Railway).
- **Protected File Storage**: Cloudflare R2 or AWS S3 private buckets for patient consultation photos.
- **Custom Domain**: e.g., `https://drmattstefanelli.com`.

---

## 2. Environment Variables Specification

Configure the following environment variables in your deployment dashboard:

```env
# Node Environment
NODE_ENV="production"

# Site Public URL
NEXT_PUBLIC_SITE_URL="https://drmattstefanelli.com"

# Database Connection (PostgreSQL Production)
DATABASE_URL="postgresql://username:password@db-host:5432/drstefanelli_db?schema=public"

# Admin Authentication Secret
JWT_SECRET="generate-a-strong-64-character-cryptographic-secret"

# Clinical Contact Settings
CLINIC_PHONE="+971522100080"
CLINIC_WHATSAPP="971522100080"
CLINIC_EMAIL="drmattstefanelli@gmail.com"

# Optional SMTP Notifications
SMTP_HOST="smtp.provider.com"
SMTP_PORT="587"
SMTP_USER="notifications@drstefanelli.com"
SMTP_PASS="smtp-password"
NOTIFICATION_RECIPIENT="drmattstefanelli@gmail.com"
```

---

## 3. Deployment Steps on Vercel

1. **Connect Repository**:
   Import repository to Vercel.
2. **Build Configuration**:
   - Framework Preset: `Next.js`
   - Build Command: `npx prisma generate && next build`
   - Output Directory: `.next`
   - Install Command: `npm install`
3. **Database Preparation**:
   Run schema push and seeds on your production database:
   ```bash
   npx prisma db push
   node prisma/seed.js
   ```
4. **Deploy**:
   Trigger deployment and verify that all static pages and API endpoints respond with 200 OK.
