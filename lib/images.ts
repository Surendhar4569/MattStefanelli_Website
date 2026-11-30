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
    src: '/images/home/hero/medical-aesthetic-hero.webp',
    alt: 'Dr. Matt Stefanelli Plastic Surgery & Aesthetic Medicine Dubai',
    caption: 'Advanced surgical suites and clinical consultation in Dubai',
    width: 1920,
    height: 1080,
  },
  doctorIntro: {
    src: '/images/home/doctor-introduction/dr-matt-profile-editorial.webp',
    alt: 'Dr. Matt Stefanelli, MD, MBA, FEBOPRAS - French Plastic Surgeon',
    caption: 'French and European Board-Certified Plastic Surgeon & Anatomist',
    width: 1200,
    height: 1500,
  },
  consultationSuite: {
    src: '/images/home/consultation/consultation-suite.webp',
    alt: 'FMC Medical Center Consultation Suite Dubai',
    caption: 'Private consultation rooms at FMC Medical Center, Umm Suqeim 3, Dubai',
    width: 1600,
    height: 1067,
  },
  aboutProfile: {
    src: '/images/about/doctor-profile/dr-matt-stefanelli-about.webp',
    alt: 'Dr. Matt Stefanelli Clinical Practice & Surgery',
    caption: 'Over two decades of surgical mastery in Paris and Dubai',
    width: 1200,
    height: 1600,
  },
  surgicalTheater: {
    src: '/images/about/professional-background/surgical-theater.webp',
    alt: 'State-of-the-Art Operating Theater Dubai',
    caption: 'Accredited surgical facility adhering to international safety protocols',
    width: 1600,
    height: 1067,
  },
  anatomyEducation: {
    src: '/images/about/education/anatomical-education.webp',
    alt: 'iClass Anatomy Cadaveric Dissection Lab',
    caption: 'Scientific Director of iClass Anatomy & IDISSECT Dubai',
    width: 1600,
    height: 1067,
  },
  research: {
    src: '/images/research/scientific-research-publications.webp',
    alt: 'Scientific Research & PubMed Publications',
    caption: '14 peer-reviewed clinical articles published in international journals',
    width: 1600,
    height: 1067,
  },
  education: {
    src: '/images/education/iclass-anatomy-symposium.webp',
    alt: 'iClass Anatomy Global Symposium & Masterclasses',
    caption: 'Empowering surgeons worldwide with anatomical dissection masterclasses',
    width: 1600,
    height: 1067,
  },
  iclassAnatomy: {
    src: '/images/education/iclass-anatomy-symposium.webp',
    alt: 'iClass Anatomy Global Symposium & Masterclasses',
    caption: 'Empowering surgeons worldwide with anatomical dissection masterclasses',
    width: 1600,
    height: 1067,
  },
  clinicExterior: {
    src: '/images/clinic/fmc-dubai-exterior.webp',
    alt: 'FMC Medical Center Dubai Exterior',
    caption: 'FMC Medical Center, Villa 5, Al Wasl Road, Umm Suqeim 3, Dubai',
    width: 1600,
    height: 1067,
  },
  clinicLounge: {
    src: '/images/clinic/clinic-reception-lounge.webp',
    alt: 'FMC Medical Center Reception & Patient Lounge',
    caption: 'Welcoming, discreet clinical reception lounge in Dubai',
    width: 1600,
    height: 1067,
  },
  patientCare: {
    src: '/images/patient-stories/patient-stories-care.webp',
    alt: 'Patient Care & Post-Operative Follow Up',
    caption: 'Attentive, compassionate patient journey and clinical recovery care',
    width: 1600,
    height: 1067,
  },
  anatomicalPrecision: {
    src: '/images/shared/anatomical-precision.webp',
    alt: 'Anatomical Precision in Plastic Surgery',
    caption: 'Anatomical mapping ensuring nerve and vascular preservation',
    width: 1600,
    height: 1067,
  },
} as const

// Treatment Category Image Registry
export const TREATMENT_CATEGORY_IMAGES: Record<string, LocalImageAsset> = {
  'face-surgery': {
    src: '/images/treatments/face/facelift-treatment.webp',
    alt: 'Facial Surgery & Deep Plane Facelift Procedures',
    caption: 'Deep Plane Facelift, Blepharoplasty, Rhinoplasty and Cervicofacial Lifts',
    width: 1200,
    height: 800,
  },
  'non-surgical-facial': {
    src: '/images/treatments/non-surgical-face/non-surgical-facial.webp',
    alt: 'Non-Surgical Facial Aesthetics & Injectables',
    caption: 'Anatomical Dermal Fillers, Neuromodulators, Biostimulators and Skin Rejuvenation',
    width: 1200,
    height: 800,
  },
  'breast-surgery': {
    src: '/images/treatments/breast/breast-surgery-consultation.webp',
    alt: 'Aesthetic & Reconstructive Breast Surgery',
    caption: 'Composite Breast Augmentation, Mastopexy, Breast Reduction and Explantation',
    width: 1200,
    height: 800,
  },
  'buttock-surgery': {
    src: '/images/treatments/buttocks/buttock-reshaping.webp',
    alt: 'Buttock Reshaping & #FrenchButtReshaping Protocol',
    caption: 'Ultrasound-Guided Subcutaneous Fat Grafting and Anatomical Implants',
    width: 1200,
    height: 800,
  },
  'body-contouring': {
    src: '/images/treatments/body-contouring/body-contouring.webp',
    alt: 'High Definition Body Contouring & Liposculpture',
    caption: 'Total Definer HD Liposculpture, Abdominoplasty and Mommy Makeover',
    width: 1200,
    height: 800,
  },
  'body-fillers-contouring': {
    src: '/images/treatments/body-fillers/body-fillers-contouring.webp',
    alt: 'Body Fillers & Non-Surgical Body Contouring',
    caption: 'Hyaluronic Acid and Lanluma / Sculptra Non-Surgical Volumization',
    width: 1200,
    height: 800,
  },
  'female-intimate-surgery': {
    src: '/images/treatments/female-intimate/female-intimate-aesthetics.webp',
    alt: 'Female Intimate Surgery & Rejuvenation',
    caption: 'Labiaplasty, Hood Reduction, Perineoplasty and Intimate Volumization',
    width: 1200,
    height: 800,
  },
  'male-intimate-surgery': {
    src: '/images/treatments/male-intimate/male-intimate-aesthetics.webp',
    alt: 'Male Intimate Aesthetics & Surgery',
    caption: 'Penile Girth Enhancement, Scrotal Contouring and Intimate Aesthetics',
    width: 1200,
    height: 800,
  },
  'energy-based-treatments': {
    src: '/images/treatments/energy-based/energy-based-devices.webp',
    alt: 'Energy-Based Devices & Tissue Tightening',
    caption: 'Morpheus8, BodyTite, FaceTite and Advanced Fractional RF Technologies',
    width: 1200,
    height: 800,
  },
  'reconstructive-surgery': {
    src: '/images/treatments/reconstructive/reconstructive-consultation.webp',
    alt: 'Reconstructive Plastic Surgery',
    caption: 'Scar Revision, Tissue Defect Repair, Trauma Reconstruction and Lesion Excision',
    width: 1200,
    height: 800,
  },
}

/**
 * Returns the local image for any category slug with fallback.
 */
export function getCategoryImageUrl(slug: string): LocalImageAsset {
  return TREATMENT_CATEGORY_IMAGES[slug] || {
    src: '/images/home/hero/medical-aesthetic-hero.webp',
    alt: 'Dr. Matt Stefanelli Plastic Surgery Dubai',
    caption: 'Surgical and aesthetic treatments at FMC Medical Center Dubai',
    width: 1200,
    height: 800,
  }
}
