# Dr. Matt Stefanelli — Premium Medical Platform
### French Plastic, Reconstructive & Aesthetic Surgeon & Anatomist (Dubai, UAE)

> **MD, MBA, FEBOPRAS** * Board-Certified CFCPRE (France) & EBOPRAS (Europe)  
> Scientific Director, iClass Anatomy * FMC Medical Center, Villa 5, Al Wasl Road, Umm Suqeim 3, Dubai

---

## 1. Overview

This repository contains the complete, production-ready medical web application for **Dr. Matt Stefanelli**. Built with Next.js 14 (App Router), React, TypeScript, Tailwind CSS, Prisma ORM, and SQLite/PostgreSQL, the platform communicates European surgical heritage, anatomical authority, and the signature French Touch in Dubai.

### Core Highlights
- **All 14 PubMed Publications**: Individually detailed with PMIDs, direct NCBI links, and category filters (featuring the 2026 GRAFT Score).
- **All 10 Clinical Treatment Categories**: 48+ procedures across Face Surgery, Non-Surgical Facial, Breast Surgery, Buttock Surgery, Body Contouring, Body Fillers, Female Intimate Surgery, Male Intimate Surgery, Energy-Based Treatments, and Reconstructive Surgery.
- **Career Timeline (2005–2026)**: Documented professional milestones, surgical flap innovations (MNT & PHAT), and academic appointments.
- **Interactive Consultation Booking**: Complete lead triage engine with consultation modality selection (In-Person Dubai vs Online Video) and UAE PDPL compliance.
- **WhatsApp Concierge Integration**: Contextual deep-linking directly pre-filling specific procedure names to `+971 52 210 0080`.
- **Administrative CMS Back-office**: Secure portal (`/admin/login`) with JWT session handling, lead management, and audit logging.

---

## 2. Project Architecture

```
d:\MattStefanelli_Website\
├── app/
│   ├── layout.tsx              # Root HTML, Global Navigation, Schema.org
│   ├── page.tsx                # Flagship Homepage with 16 sections
│   ├── about/page.tsx          # Biography, Timeline (2005-2026), Credentials
│   ├── treatments/page.tsx     # All 10 Categories & 48 Procedures with Drawers
│   ├── research-publications/  # All 14 PubMed Papers with Filters & Links
│   ├── education/page.tsx      # iClass Anatomy, IDISSECT, Global Faculty
│   ├── patient-stories/        # Verified Reviews & Consent Guidelines
│   ├── contact/page.tsx        # FMC Clinic Details, Map Link, Contact Form
│   ├── book-consultation/      # Consultation Booking Wizard
│   ├── privacy-policy/         # UAE PDPL Decree-Law No. 45
│   ├── terms/page.tsx          # Terms & Clinical Disclaimers
│   ├── consent/page.tsx        # Patient Consent Protocol
│   ├── admin/login/            # Secure CMS Login
│   ├── admin/dashboard/        # Lead Triage Dashboard
│   ├── api/                    # REST APIs (enquiries, contact, auth)
│   ├── sitemap.ts              # Dynamic XML Sitemap
│   └── robots.ts               # Robots.txt Directives
├── components/                 # Reusable UI & Layout Components
├── data/                       # Verified JSON datasets (publications, treatments, timeline)
├── lib/                        # Prisma, Auth, WhatsApp, SEO utilities
├── prisma/                     # Schema & Database Seeder
├── scripts/                    # Automated Test Suite (`npm test`)
└── docs/                       # Project Documentation
```

---

## 3. Quick Start & Local Development

### Prerequisites
- Node.js >= 18.x (tested on v22.18.0)
- npm >= 9.x

### Installation & Database Setup
```bash
# 1. Install dependencies
npm install

# 2. Generate Prisma client & initialize database
npx prisma generate
npx prisma db push

# 3. Seed verified publications, treatments, and admin user
node prisma/seed.js

# 4. Run automated test suite
npm test

# 5. Start development server
npm run dev
```

Visit `http://localhost:3000` in your browser.

---

## 4. Admin CMS Credentials

- **Portal URL**: `/admin/login`
- **Email**: `admin@drstefanelli.com`
- **Password**: `Stefanelli2026!#`

---

## 5. Required Project Documentation

- [`PROJECT_ARCHITECTURE.md`](./PROJECT_ARCHITECTURE.md): System topology and architecture.
- [`CONTENT_COMPLETENESS.md`](./CONTENT_COMPLETENESS.md): Source document requirements matrix.
- [`CLIENT_CONFIRMATION_CHECKLIST.md`](./CLIENT_CONFIRMATION_CHECKLIST.md): Doctor approval checklist.
- [`API_DOCUMENTATION.md`](./API_DOCUMENTATION.md): REST endpoints and request/response specifications.
- [`DATABASE_DOCUMENTATION.md`](./DATABASE_DOCUMENTATION.md): Relational models and PostgreSQL migration guide.
- [`DEPLOYMENT_GUIDE.md`](./DEPLOYMENT_GUIDE.md): Cloud hosting instructions.
- [`TEST_REPORT.md`](./TEST_REPORT.md): Complete QA test execution results.
- [`SEO_CHECKLIST.md`](./SEO_CHECKLIST.md): Structured data and search engine optimization.
