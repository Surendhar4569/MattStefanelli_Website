# Project Architecture & Technical Specifications
## Dr. Matt Stefanelli — Premium Plastic Surgery & Aesthetic Medicine Platform

---

## 1. Executive Summary & Design Vision

The platform for **Dr. Matt Stefanelli, MD, MBA, FEBOPRAS** is architected as an ultra-premium, high-performance medical web application. It bridges French surgical heritage with Middle Eastern luxury standards, emphasizing scientific rigor, anatomical authority, and patient discretion.

### Visual & Architectural Pillars
- **Aesthetic Direction**: Deep Mediterranean Navy (`#14263D`), Warm Architectural Ivory (`#F8F6F1`), Muted Champagne Gold (`#B69A70`), Crisp Surgical White (`#FFFFFF`), and Refined Slate Charcoal (`#202833`).
- **Typography Hierarchy**: Elegant serif headers (Playfair Display / Cormorant Garamond style) paired with clean, accessible geometric sans-serif for clinical readability (Plus Jakarta Sans / Inter).
- **Restrained Motion**: Subtle Framer Motion orchestrations (staggered fades, smooth micro-interactions) with strict reduced-motion support.

---

## 2. Technology Stack & Topology

```
+-----------------------------------------------------------------------------------+
|                                 CLIENT TIER                                       |
|  Next.js 15+ (App Router)  *  React 19  *  TypeScript  *  Tailwind CSS            |
|  Framer Motion (Hardware-accelerated)  *  Lucide Icons  *  next-intl / i18n       |
+-----------------------------------------------------------------------------------+
                                         |
                                         v
+-----------------------------------------------------------------------------------+
|                             NEXT.JS APP ROUTER CORE                               |
|  - Route Handlers (/api/enquiries, /api/auth, /api/publications, /api/treatments) |
|  - Server-Side Rendering (SSR) for Treatment & Publication SEO                     |
|  - Edge-ready Caching & Incremental Static Regeneration (ISR)                     |
|  - Dynamic Metadata Generators & JSON-LD Structured Data Injectors                |
+-----------------------------------------------------------------------------------+
                                         |
                                         v
+-----------------------------------------------------------------------------------+
|                              DATA & SECURITY LAYER                                |
|  - Prisma ORM (Type-safe query engine)                                             |
|  - SQLite (Local development zero-dependency) / PostgreSQL (Production deploy)    |
|  - Argon2/Bcrypt password hashing & JWT secure cookie administration              |
|  - Protected media storage & sanitized upload processing                          |
|  - UAE PDPL Data Protection & Audit Trail Engine                                  |
+-----------------------------------------------------------------------------------+
```

---

## 3. Directory Structure

```
d:\MattStefanelli_Website\
├── app/
│   ├── [locale]/                   # Multilingual route tree (en, fr)
│   │   ├── layout.tsx              # Root HTML, Fonts, Global Header, Footer
│   │   ├── page.tsx                # Premium Homepage
│   │   ├── about/
│   │   │   └── page.tsx            # Comprehensive Biography & Timeline
│   │   ├── treatments/
│   │   │   ├── page.tsx            # Central Treatment Category Grid
│   │   │   └── [category]/
│   │   │       ├── page.tsx        # Category landing (e.g. /face-surgery)
│   │   │       └── [slug]/
│   │   │           └── page.tsx    # Individual Procedure Page (e.g. /facelift)
│   │   ├── research-publications/
│   │   │   └── page.tsx            # All 14 Publications, Filters, PubMed links
│   │   ├── education/
│   │   │   └── page.tsx            # iClass Anatomy, IDISSECT, Global Faculty
│   │   ├── patient-stories/
│   │   │   └── page.tsx            # Consented Patient Cases & Real Reviews
│   │   ├── blog/
│   │   │   ├── page.tsx            # Medical Insights & Awareness Index
│   │   │   └── [slug]/page.tsx     # Medical Article Detail
│   │   ├── contact/
│   │   │   └── page.tsx            # Clinic Details, Interactive Map, Info
│   │   ├── book-consultation/
│   │   │   └── page.tsx            # Structured Consultation Booking Engine
│   │   ├── privacy-policy/
│   │   │   └── page.tsx            # UAE PDPL Compliance Policy
│   │   ├── terms/
│   │   │   └── page.tsx            # Terms & Medical Disclaimers
│   │   └── consent/
│   │       └── page.tsx            # Patient Image & Testimonial Consent Protocol
│   ├── admin/                      # CMS & Administrative Back-office
│   │   ├── login/
│   │   │   └── page.tsx            # Secure Admin Authentication
│   │   ├── dashboard/
│   │   │   ├── page.tsx            # KPI Overview & Recent Activity
│   │   │   ├── enquiries/          # Lead management, triage, notes
│   │   │   ├── treatments/         # Content editor for procedures
│   │   │   ├── publications/       # Academic bibliography manager
│   │   │   ├── patient-stories/    # Consent verification & case manager
│   │   │   ├── blog/               # Medical awareness editor
│   │   │   └── settings/           # Clinic addresses, hours, doctor profiles
│   ├── api/                        # REST API Route Handlers
│   │   ├── auth/                   # Login, session verification, logout
│   │   ├── enquiries/              # Secure submission & coordinator alert
│   │   ├── publications/           # Query & filter PubMed scientific papers
│   │   ├── treatments/             # Dynamic catalog query
│   │   └── upload/                 # Secure multi-part document/photo handler
│   ├── robots.ts                   # Search Engine Directive Generator
│   └── sitemap.ts                  # Dynamic XML Sitemap Generator
├── components/
│   ├── ui/                         # Base Atomic Components (Button, Modal, Card, Badge)
│   ├── layout/                     # Header, Sticky Nav, Language Switcher, Footer
│   ├── home/                       # Hero, Philosophy, VideoSection, Highlights
│   ├── treatments/                 # CategoryFilter, TreatmentCard, FAQAccordion
│   ├── publications/               # PublicationCard, FilterBar, CitationModal
│   ├── booking/                    # BookingWizard, DatePicker, FileUpload
│   ├── common/                     # WhatsAppFloatingCTA, FrenchTouchBadge, SEOBreadcrumbs
│   └── admin/                      # AdminSidebar, DataTable, StatusPill, ConsentBadge
├── lib/
│   ├── prisma.ts                   # Singleton Prisma Client
│   ├── auth.ts                     # JWT & Password Hashing Utilities
│   ├── seo.ts                      # JSON-LD Schema Generators (Physician, Procedure, FAQ)
│   ├── whatsapp.ts                 # Contextual WhatsApp deep-link builder
│   └── email.ts                    # Notification transporter
├── prisma/
│   ├── schema.prisma               # Complete Relational Schema
│   └── seed.ts                     # Complete Seeding Script (all 14 papers, 48 treatments)
├── data/
│   ├── publications.json           # All 14 Research Papers with exact PMIDs
│   ├── treatments.json             # All 10 Categories & 48 Procedures
│   ├── timeline.json               # Chronological milestones 2005–2026
│   └── dictionary.json             # English & French UI translations
├── public/
│   ├── images/                     # Structured WebP optimized assets & placeholders
│   └── uploads/                    # Isolated local file storage
└── docs/                           # Project verification & handover documentation
```

---

## 4. Database Entity Architecture (Prisma)

The database schema models all clinical, academic, and administrative requirements:

1. **User / AdminUser**: Credentials, role (`SUPER_ADMIN`, `COORDINATOR`, `EDITOR`), audit relationship.
2. **AppointmentEnquiry**:
   - Patient contact details (Name, Email, Phone, WhatsApp, Country).
   - Clinical preferences (Treatment of interest, Category, Consultation type: `IN_PERSON_DUBAI` vs `ONLINE_VIDEO`).
   - Scheduling preferences (Preferred Date, Preferred Time of Day).
   - Optional secure file attachment (`photoUrl`, MIME validation).
   - Workflow state: `PENDING_REVIEW`, `CONTACTED`, `SCHEDULED`, `ARCHIVED`.
   - Internal coordinator notes and timestamps.
3. **TreatmentCategory**: Slug, Name (EN/FR), Description, Order index.
4. **Treatment**:
   - Foreign key to Category.
   - Slugs for SEO (`/treatments/face-surgery/facelift-dubai`).
   - Overview, Candidate suitability, Surgical/Clinical methodology, Recovery expectations, Risks, FAQs, Medical disclaimer.
   - Doctor approval status flag (`isApprovedByDoctor: Boolean`).
5. **Publication**:
   - All 14 research papers.
   - Title, Authors, Journal, Year, Volume/Issue, PMID, PubMed URL, Category (`LIPOSCULPTURE`, `FACIAL_ANATOMY`, `RECONSTRUCTIVE`, `SAFETY_PROTOCOL`).
6. **PatientStory**:
   - Title, Procedure tag, Story narrative, Verified source (`CLINICS_ON_CALL`, `DOCTOR_CASE`, `INDEPENDENT`).
   - **Consent Verification Record**: `hasWrittenConsent`, `consentDocumentRef`, `isApprovedForWeb`.
7. **ProfessionalMilestone**:
   - Year, Title, Organization/Institution, Location, Category (`EDUCATION`, `PUBLICATION`, `SURGICAL_INNOVATION`, `HUMANITARIAN`).
8. **AuditLog**:
   - Tracks modifications to enquiries, patient stories, and clinical content.

---

## 5. Security & Privacy Safeguards (UAE PDPL & Healthcare Standard)

1. **No Accidental Public Storage**: Patient photos uploaded via the booking wizard are stored in an unlisted directory or secured cloud bucket, accessible only via authenticated admin sessions.
2. **Explicit Consent Checkboxes**: Form submissions mandate an unchecked-by-default checkbox referencing UAE Federal Decree-Law No. 45 of 2021 regarding healthcare communication.
3. **Strict Disclaimer Boundaries**: The booking engine explicitly informs the patient: *"Submitting this enquiry does not confirm a medical appointment or establish a doctor-patient relationship. Our clinic coordinator will review your request and contact you directly."*
4. **Sanitized Input & Rate Limiting**: All form submissions pass through strict Zod schemas with regex phone validation and cross-site scripting (XSS) filters. Rate limits prevent automated spam bots on consultation routes.
