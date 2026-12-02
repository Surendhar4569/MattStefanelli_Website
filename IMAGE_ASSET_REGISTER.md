# DR. MATT STEFANELLI — IMAGE ASSET REGISTER

**Last Updated:** December 1, 2026  
**Policy:** Strictly local storage inside `public/images/`. Zero external remote image URLs or CDNs referenced by application code. All assets verified via `node scripts/verify-assets.js` (`18/18` core photos + `55/55` bespoke anatomical SVG plates + `66/66` unique procedure mappings passing, `0` remote violations, `0` duplicate images within or across categories).

---

## 1. Active Local Asset Ledger (18 Registered Assets)

| # | File Name | Local Path | Page / Section | Subject Summary & Origin | Replacement Status |
|---:|---|---|---|---|---|
| 1 | `consultation-suite.jpg` | `/images/home/consultation/consultation-suite.jpg` | Homepage Consultation & Fallback | Bespoke travertine & linen Dubai consultation room architecture (no people) | **Replaced** (Removed Spanish hospital blood-bank desk) |
| 2 | `clinic-reception-lounge.jpg` | `/images/clinic/clinic-reception-lounge.jpg` | Contact Reception Lounge & Hero Fallback | Sunlit travertine reception console & linen seating (no people) | **Replaced** (Removed dental clinic interior) |
| 3 | `fmc-dubai-exterior.webp` | `/images/clinic/fmc-dubai-exterior.webp` | Contact Hero | Architectural Dubai skyline view (David Rodrigo / Unsplash archive) | Retained |
| 4 | `surgical-theater.webp` | `/images/about/professional-background/surgical-theater.webp` | Homepage Bio & About Page | Clean hospital operating theater interior (Piron Guillaume / Unsplash archive) | Retained |
| 5 | `anatomical-precision.webp` | `/images/shared/anatomical-precision.webp` | About WORLDPLAST & Education IDISSECT | Clinical hand radiographic anatomy frame (Jesse Orrico / Unsplash archive) | **Reassigned** (Replaced generic red stethoscope) |
| 6 | `scientific-research-publications.webp` | `/images/research/scientific-research-publications.webp` | Research & Publications Hero | Clinical laboratory research vials (Louis Reed / Unsplash archive) | Retained |
| 7 | `iclass-anatomy-symposium.webp` | `/images/education/iclass-anatomy-symposium.webp` | Homepage & Education Hero | International medical conference audience (Evangeline Shaw / Unsplash archive) | Retained |
| 8 | `patient-stories-care.jpg` | `/images/patient-stories/patient-stories-care.jpg` | Patient Stories Hero | Serene private hospitality lounge with linen chair & herbal tea (no people) | **Replaced** (Removed nurse flu-shot vaccination photo) |
| 9 | `facelift-treatment.webp` | `/images/treatments/face/facelift-treatment.webp` | Treatments / Face Surgery | Illustrative facial/neck editorial portrait (Sander Sammy / Unsplash archive) | Retained (Tagged illustrative only) |
| 10 | `non-surgical-facial.jpg` | `/images/treatments/non-surgical-face/non-surgical-facial.jpg` | Treatments / Non-Surgical Face | Frosted glass clinical serum bottle & stainless medical tray on travertine | **Replaced** (Removed commercial makeup flatlay) |
| 11 | `breast-surgery-consultation.webp` | `/images/treatments/breast/breast-surgery-consultation.webp` | Treatments / Breast Surgery | Operating theater surgical team beneath OR lighting (CDC / Unsplash archive) | Retained |
| 12 | `buttock-reshaping.jpg` | `/images/treatments/buttocks/buttock-reshaping.jpg` | Treatments / Buttock Surgery | Minimalist matte limestone sculptural forms illustrating balanced bilateral proportions | **Replaced** (Removed gym barbell floor photo) |
| 13 | `body-contouring.jpg` | `/images/treatments/body-contouring/body-contouring.jpg` | Treatments / Body Contouring | Alabaster museum torso sculpture study on honed stone plinth | **Replaced** (Removed weightlifting dumbbell rack photo) |
| 14 | `body-fillers-contouring.jpg` | `/images/treatments/body-fillers/body-fillers-contouring.jpg` | Treatments / Body Fillers | Unbranded glass clinical ampoules on unbleached linen & travertine stone | **Replaced** (Removed sunset yoga silhouette) |
| 15 | `female-intimate-aesthetics.jpg` | `/images/treatments/female-intimate/female-intimate-aesthetics.jpg` | Treatments / Female Intimate | Curved sandstone architectural niche with Belgian linen & ceramic stems | **Replaced** (Removed backlit yoga meditation pose) |
| 16 | `male-intimate-aesthetics.jpg` | `/images/treatments/male-intimate/male-intimate-aesthetics.jpg` | Treatments / Male Intimate | Dignified honed charcoal basalt & walnut architectural sanctuary still life | **Replaced** (Removed outdoor youth bomber-jacket portrait) |
| 17 | `energy-based-devices.jpg` | `/images/treatments/energy-based/energy-based-devices.jpg` | Treatments / Energy-Based Devices | Modern outpatient aesthetic dermatology & device treatment suite | **Replaced** (Removed heavy general surgery OR bed) |
| 18 | `reconstructive-consultation.jpg` | `/images/treatments/reconstructive/reconstructive-consultation.jpg` | Treatments / Reconstructive Surgery | Surgical calipers, steel ruler, and architectural sketching workbench | **Replaced** (Removed `"Kostner, M.D."` smartphone stock coat) |

---

## 2. Clinical Imagery Compliance Rules

1. **No Patient or Physician Impersonation:** Stock and generated assets depict environments, anatomical sculpture studies, or clinical instruments strictly for editorial context. None are presented as Dr. Matt Stefanelli, his actual surgical patients, or real clinical before-and-after results (`app/consent/page.tsx` states this explicitly).
2. **Doctor Official Portraits:** The header, Homepage hero card, and About profile card intentionally render the crisp monogram / `DoctorAvatar` illustration until Dr. Matt Stefanelli provides verified official studio photography.
3. **Genuine Pre/Post-Operative Cases:** Clinical patient transformations remain withheld from public pages until signed UAE PDPL & DHA written release forms are reviewed and approved.


---

## 3. Procedure-Specific Image Differentiation (`66` Unique Mappings & `55` Bespoke Anatomical SVG Plates)

Managed in [`lib/procedure-images.ts`](file:///D:/MattStefanelli_Website/lib/procedure-images.ts) and verified by [`scripts/verify-assets.js`](file:///D:/MattStefanelli_Website/scripts/verify-assets.js):

- **`55` Bespoke Editorial Anatomical SVG Plates** stored in `public/images/illustrations/`:
  - `face-*` (6 plates): `cervical-platysma`, `periorbital-eyelid`, `auricular-otoplasty`, `mentoplasty-profile`, `malar-zygoma`, `ultrasound-masseter`
  - `nonsurgical-*` (5 plates): `neuromodulation`, `pdo-vectors`, `cervical-threads`, `dermal-layers`, `vermilion-lip`
  - `breast-*` (9 plates): `dual-plane`, `mastopexy-elevation`, `composite-lift`, `reduction-pedicle`, `explant-envelope`, `capsulectomy-plane`, `explant-mastopexy`, `nipple-projection`, `gynecomastia-chest`
  - `buttock-*` (6 plates): `graft-score`, `subcutaneous-plane`, `intramuscular-implant`, `biconvex-profile`, `lift-fold`, `proportion-reduction`
  - `body-*` (13 plates): `vaser-liposuction`, `hd-abdomen`, `male-v-taper`, `female-waist`, `muscle-grafting`, `dorsal-latissimus`, `arm-deltoid`, `lower-limb`, `abdominoplasty-diastasis`, `mommy-makeover`, `circumferential-lift`, `brachioplasty`, `cruroplasty`
  - `fillers-*` (2 plates): `trochanteric-fat`, `contour-smoothing`
  - `intimate-*` (5 plates): `comfort-symmetry`, `prepuce-balance`, `isgaps-regenerative`, `volume-cushioning`, `perineal-repair`
  - `energy-*` (4 plates): `laser-epidermal`, `rf-dermal`, `hifu-smas`, `teslaformer-muscle`
  - `recon-*` (5 plates): `breast-subunit`, `nasal-subunits`, `auricular-subunits`, `mnt-flap`, `phat-flap`
- Remaining `11` flagship procedures pair directly with distinct verified local clinical/editorial `.jpg`/`.webp` photography (`facelift-treatment.webp`, `non-surgical-facial.jpg`, `patient-stories-care.jpg`, `breast-surgery-consultation.webp`, `buttock-reshaping.jpg`, `body-fillers-contouring.jpg`, `female-intimate-aesthetics.jpg`, `male-intimate-aesthetics.jpg`, `energy-based-devices.jpg`, `reconstructive-consultation.jpg`, `anatomical-precision.webp`), resulting in **`66/66` globally unique visual paths** across all treatment pages.
