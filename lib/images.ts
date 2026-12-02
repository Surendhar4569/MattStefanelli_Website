/**
 * DR. MATT STEFANELLI — LOCAL IMAGE ASSET CATALOG
 *
 * Strict local asset storage under public/images/
 * Zero remote dependencies (Unsplash, Pexels, Pixabay, etc.)
 * Cataloged in IMAGE_ASSET_REGISTER.md
 */

export interface LocalImageAsset {
  src: string
  alt: string
  caption?: string
  width: number
  height: number
}

// Department / Section Hero & Editorial Images
export const SITE_IMAGES = {
  homeHero: {
    src: '/images/clinic/clinic-reception-lounge.jpg',
    alt: 'Minimalist private plastic surgery consultation suite interior in Dubai',
    caption: 'Private consultation environment in Dubai, UAE',
    width: 1408,
    height: 768,
  },
  doctorIntro: {
    src: '/images/about/professional-background/surgical-theater.webp',
    alt: 'Accredited surgical operating theater for plastic and reconstructive procedures',
    caption: 'Hospital surgical suite adhering to international clinical standards',
    width: 1400,
    height: 900,
  },
  consultationSuite: {
    src: '/images/home/consultation/consultation-suite.jpg',
    alt: 'Sunlit private aesthetic surgery consultation room in Dubai',
    caption: 'Private consultation suite at FMC Medical Center, Umm Suqeim 3, Dubai',
    width: 1408,
    height: 768,
  },
  aboutProfile: {
    src: '/images/about/professional-background/surgical-theater.webp',
    alt: 'Surgical theater and clinical environment',
    caption: 'European surgical standards applied to private clinical practice in Dubai',
    width: 1400,
    height: 900,
  },
  surgicalTheater: {
    src: '/images/about/professional-background/surgical-theater.webp',
    alt: 'Accredited operating theater with surgical lighting',
    caption: 'Accredited hospital operating room adhering to international safety standards',
    width: 1400,
    height: 900,
  },
  anatomyEducation: {
    src: '/images/shared/anatomical-precision.webp',
    alt: 'Diagnostic radiographic visualization illustrating anatomical structure in surgical education',
    caption: 'Anatomical teaching and surgical planning across Paris and Dubai',
    width: 1600,
    height: 1067,
  },
  research: {
    src: '/images/research/scientific-research-publications.webp',
    alt: 'Scientific laboratory research supporting peer-reviewed plastic surgery literature',
    caption: 'Peer-reviewed scientific contributions indexed on PubMed',
    width: 1200,
    height: 800,
  },
  education: {
    src: '/images/education/iclass-anatomy-symposium.webp',
    alt: 'International medical symposium and anatomical education auditorium',
    caption: 'Scientific faculty lectures and cadaver workshops for surgeons and aesthetic physicians',
    width: 1600,
    height: 1067,
  },
  iclassAnatomy: {
    src: '/images/education/iclass-anatomy-symposium.webp',
    alt: 'Medical education symposium auditorium representing iClass Anatomy and IDISSECT conferences',
    caption: 'International surgical anatomy education and congress teaching',
    width: 1600,
    height: 1067,
  },
  clinicExterior: {
    src: '/images/clinic/fmc-dubai-exterior.webp',
    alt: 'Dubai architectural skyline representing the UAE clinical practice location',
    caption: 'Practicing in Dubai at FMC Medical Center, Umm Suqeim 3',
    width: 1600,
    height: 1067,
  },
  clinicLounge: {
    src: '/images/clinic/clinic-reception-lounge.jpg',
    alt: 'Quiet travertine and linen clinical reception lounge in Dubai',
    caption: 'Private, discreet patient reception environment in Dubai',
    width: 1408,
    height: 768,
  },
  patientCare: {
    src: '/images/patient-stories/patient-stories-care.jpg',
    alt: 'Quiet hospitality suite designed for calm private patient consultations and follow-up',
    caption: 'Confidential consultation environment and attentive post-operative follow-up',
    width: 1280,
    height: 896,
  },
  anatomicalPrecision: {
    src: '/images/shared/anatomical-precision.webp',
    alt: 'Diagnostic anatomical hand radiograph illustrating structural precision',
    caption: 'Anatomical mapping respecting neurovascular and structural planes',
    width: 1600,
    height: 1067,
  },
} as const

// Treatment Category Image Registry (Strict Local Paths Matching Written Content)
export const TREATMENT_CATEGORY_IMAGES: Record<string, LocalImageAsset> = {
  'face-surgery': {
    src: '/images/treatments/face/facelift-treatment.webp',
    alt: 'Editorial facial proportion and balanced neck profile study (illustrative stock image, not an actual patient outcome)',
    caption: 'Facelift, Neck Lift, Blepharoplasty, Otoplasty, Chin & Cheek Implants, and Jawline Fat Transfer',
    width: 1200,
    height: 900,
  },
  'non-surgical-facial': {
    src: '/images/treatments/non-surgical-face/non-surgical-facial.jpg',
    alt: 'Clinical aesthetic vial and sterile stainless tray on travertine stone for non-surgical facial care',
    caption: 'Dermal Fillers, Botulinum Toxin, PDO Threads, PRP, Skin Quality, and Lip Contouring',
    width: 1280,
    height: 896,
  },
  'breast-surgery': {
    src: '/images/treatments/breast/breast-surgery-consultation.webp',
    alt: 'Surgical team beneath operating light preparing an accredited breast surgery theater',
    caption: 'Augmentation, Mastopexy, Reduction, Reconstruction, Explant Capsulectomy, and Gynecomastia',
    width: 1200,
    height: 900,
  },
  'buttock-surgery': {
    src: '/images/treatments/buttocks/buttock-reshaping.jpg',
    alt: 'Minimalist limestone sculptural forms illustrating balanced bilateral gluteal proportions',
    caption: 'French Butt Reshaping, Ultrasound-Guided Fat Transfer, Gluteal Implants, Lift, and Reduction',
    width: 1280,
    height: 896,
  },
  'body-contouring': {
    src: '/images/treatments/body-contouring/body-contouring.jpg',
    alt: 'Alabaster anatomical torso sculpture study illustrating balanced muscular form',
    caption: 'Liposuction, High-Definition Liposculpture, Abdominoplasty, Mommy Makeover, and Body Lift',
    width: 1280,
    height: 896,
  },
  'body-fillers-contouring': {
    src: '/images/treatments/body-fillers/body-fillers-contouring.jpg',
    alt: 'Unbranded translucent glass aesthetic vials arranged on natural linen and travertine stone',
    caption: 'Hip-Dip Correction Using Fat Transfer or Body Fillers and Localized Volumetric Smoothing',
    width: 1280,
    height: 896,
  },
  'female-intimate-surgery': {
    src: '/images/treatments/female-intimate/female-intimate-aesthetics.jpg',
    alt: 'Serene sandstone and linen sanctuary representing discrete female intimate care',
    caption: 'Labiaplasty, Labia & Clitoral Hood Reduction, Female Genital Medicine, Rejuvenation, and Reconstruction',
    width: 1280,
    height: 896,
  },
  'male-intimate-surgery': {
    src: '/images/treatments/male-intimate/male-intimate-aesthetics.jpg',
    alt: 'Dignified basalt and walnut clinical sanctuary representing confidential male intimate consultations',
    caption: 'Confidential Male Genital Aesthetic Consultations and Functional Procedures',
    width: 1280,
    height: 896,
  },
  'energy-based-treatments': {
    src: '/images/treatments/energy-based/energy-based-devices.jpg',
    alt: 'Modern outpatient dermatology and energy-based aesthetic treatment suite',
    caption: 'Laser Treatments, Radiofrequency, Virtue RF, Focused Ultrasound, and Teslaformer',
    width: 1280,
    height: 896,
  },
  'reconstructive-surgery': {
    src: '/images/treatments/reconstructive/reconstructive-consultation.jpg',
    alt: 'Surgical planning bench with stainless calipers and anatomical measuring instruments',
    caption: 'Breast, Nose & Ear Oncology Reconstruction, MNT & PHAT Flaps, Hand Surgery, and Genital Repair',
    width: 1280,
    height: 896,
  },
}

/**
 * Returns the local image for any category slug with fallback.
 */
export function getCategoryImageUrl(slug: string): LocalImageAsset {
  return (
    TREATMENT_CATEGORY_IMAGES[slug] || {
      src: '/images/home/consultation/consultation-suite.jpg',
      alt: 'Private consultation suite for Dr. Matt Stefanelli in Dubai',
      caption: 'Surgical and aesthetic treatments at FMC Medical Center, Dubai',
      width: 1408,
      height: 768,
    }
  )
}
