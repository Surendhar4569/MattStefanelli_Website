# SEO & Search Architecture Checklist
## Dr. Matt Stefanelli — Premium Medical Platform

---

## 1. Technical SEO Specifications

- [x] **Server-Side Prerendering (SSG/SSR)**: High-speed prerendered HTML for treatment pages, bio, and publications.
- [x] **Dynamic XML Sitemap (`/sitemap.xml`)**: Generates crawlable links for all 22 primary routes and all 10 treatment categories.
- [x] **Robots Directives (`/robots.txt`)**: Allows search engine indexing of all public pages while strictly protecting `/admin/` and `/api/`.
- [x] **Canonical Tags**: Injected dynamically in `<head>` referencing `https://drmattstefanelli.com`.
- [x] **OpenGraph & Twitter Cards**: Social preview metadata configured for optimal link sharing on WhatsApp, LinkedIn, and Instagram.
- [x] **Heading Hierarchy**: Strict semantic structure (Single `<h1>` per page, followed by logical `<h2>` and `<h3>` tags).

---

## 2. Structured Data (Schema.org / JSON-LD)

Implemented in `lib/seo.ts` and injected into the root layout:

1. **`Person` & `Physician` Schema**:
   - Name: Dr. Matt Stefanelli (Matthieu Beustes-Stefanelli)
   - Job Title: Plastic, Reconstructive and Aesthetic Surgeon, Anatomist
   - Medical Specialties: PlasticSurgery, DermatologicSurgery, AnatomicalPathology
   - Memberships: CFCPRE, EBOPRAS, ISGAPS, ISRAD, ISAAMS
   - Clinic: FMC Medical Center, Villa 5 Al Wasl Road, Umm Suqeim 3, Dubai, UAE
   - Coordinates: `25.1379751, 55.203172`
   - SameAs citations: Instagram, YouTube, iClass Anatomy, PubMed
2. **`MedicalProcedure` Schema**:
   - Attached to individual procedures with procedure type, description, and performer.
3. **`FAQPage` Schema**:
   - Structured questions and answers for surgical procedures.
4. **`BreadcrumbList` Schema**:
   - Hierarchical navigational trail for search engine breadcrumbs.

---

## 3. High-Intent Target Keywords

The platform integrates natural keyword optimization across Dubai and Middle Eastern aesthetic search queries:

- `Plastic Surgeon in Dubai`
- `French plastic surgeon Dubai`
- `Dr Matt Stefanelli`
- `Matthieu Beustes-Stefanelli`
- `FEBOPRAS Dubai`
- `Facelift Dubai`
- `Deep Plane Facelift Dubai`
- `Neck lift Dubai`
- `French Butt Reshaping`
- `BBL Dubai`
- `High-definition liposuction Dubai`
- `Total Definer Dubai`
- `Ultrasound jawline fat transfer Dubai`
- `MNT flap reconstruction`
- `PHAT flap reconstruction`
- `Labiaplasty Dubai`
- `FMC Medical Center plastic surgery`
