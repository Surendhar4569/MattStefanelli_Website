import { LocalImageAsset, TREATMENT_CATEGORY_IMAGES, SITE_IMAGES } from './images'

export interface ProcedureVisualAsset extends LocalImageAsset {
  kind: 'editorial-photo' | 'anatomical-illustration'
}

export const PROCEDURE_IMAGES: Record<string, ProcedureVisualAsset> = {
  // 1. Face Surgery (7)
  'facelift-dubai': {
    src: '/images/treatments/face/facelift-treatment.webp',
    alt: 'Facial rejuvenation and deep-plane aesthetic planning suite at Dr. Matt Stefanelli clinic in Dubai',
    width: 1200,
    height: 800,
    kind: 'editorial-photo',
  },
  'neck-lift-dubai': {
    src: '/images/illustrations/face-cervical-platysma.svg',
    alt: 'Anatomical illustration of the cervicomental angle and deep platysmal neck contour vectors',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'blepharoplasty-dubai': {
    src: '/images/illustrations/face-periorbital-eyelid.svg',
    alt: 'Anatomical diagram of upper supratarsal eyelid fold and lower periorbital fat compartments',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'otoplasty-dubai': {
    src: '/images/illustrations/face-auricular-otoplasty.svg',
    alt: 'Anatomical diagram of the auricular antihelix fold and concho-scaphal cranial angle',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'chin-implants-dubai': {
    src: '/images/illustrations/face-mentoplasty-profile.svg',
    alt: 'Lateral facial profile anatomical illustration showing anterior mandibular chin projection',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'cheek-implants-dubai': {
    src: '/images/illustrations/face-malar-zygoma.svg',
    alt: 'Midfacial zygomatic arch and malar projection anatomical guide',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'jawline-fat-transfer-dubai': {
    src: '/images/illustrations/face-ultrasound-masseter.svg',
    alt: 'Ultrasound-guided lower facial jawline and sub-SMAS contour restoration illustration',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },

  // 2. Non-Surgical Facial Treatments (7)
  'dermal-fillers-dubai': {
    src: '/images/treatments/non-surgical-face/non-surgical-facial.jpg',
    alt: 'Clinical aesthetic vial and sterile stainless tray on travertine stone for non-surgical facial care',
    width: 1280,
    height: 896,
    kind: 'editorial-photo',
  },
  'botox-dubai': {
    src: '/images/illustrations/nonsurgical-neuromodulation.svg',
    alt: 'Illustration of upper facial mimetic muscle zones for targeted neuromodulation',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'pdo-threads-dubai': {
    src: '/images/illustrations/nonsurgical-pdo-vectors.svg',
    alt: 'Anatomical vector illustration for resorbable subdermal PDO thread elevation',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'neckline-correction-pdo-threads-dubai': {
    src: '/images/illustrations/nonsurgical-cervical-threads.svg',
    alt: 'Cervical and submental support vector illustration for neckline PDO thread placement',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'prp-treatments-dubai': {
    src: '/images/patient-stories/patient-stories-care.jpg',
    alt: 'Quiet clinical hospitality suite for regenerative PRP consultation and follow-up in Dubai',
    width: 1280,
    height: 896,
    kind: 'editorial-photo',
  },
  'skin-quality-treatments-dubai': {
    src: '/images/illustrations/nonsurgical-dermal-layers.svg',
    alt: 'Dermal layer diagram showing extracellular matrix, elastin, and micro-hydration planes',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'lip-augmentation-dubai': {
    src: '/images/illustrations/nonsurgical-vermilion-lip.svg',
    alt: 'Perioral vermilion border, Cupid’s bow, and labial proportion diagram',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },

  // 3. Breast Surgery (10)
  'breast-augmentation-implants-dubai': {
    src: '/images/illustrations/breast-dual-plane.svg',
    alt: 'Dual-plane pectoral and subglandular anatomical diagram for breast augmentation',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'breast-lift-mastopexy-dubai': {
    src: '/images/illustrations/breast-mastopexy-elevation.svg',
    alt: 'Mastopexy parenchymal elevation and nipple-areolar transposition diagram',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'augmentation-mastopexy-dubai': {
    src: '/images/illustrations/breast-composite-lift.svg',
    alt: 'Composite augmentation mastopexy illustration showing volume support and envelope lift',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'breast-reduction-dubai': {
    src: '/images/illustrations/breast-reduction-pedicle.svg',
    alt: 'Vascular pedicle and proportional chest load relief diagram for reduction mammoplasty',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'breast-reconstruction-dubai': {
    src: '/images/treatments/breast/breast-surgery-consultation.webp',
    alt: 'Private breast surgery and reconstructive planning consultation room in Dubai',
    width: 1200,
    height: 800,
    kind: 'editorial-photo',
  },
  'breast-implant-removal-explant-dubai': {
    src: '/images/illustrations/breast-explant-envelope.svg',
    alt: 'Explant anatomical diagram illustrating native tissue envelope reassessment',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'capsulectomy-dubai': {
    src: '/images/illustrations/breast-capsulectomy-plane.svg',
    alt: 'Periprosthetic capsule plane diagram for surgical capsulectomy planning',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'explant-with-breast-lift-dubai': {
    src: '/images/illustrations/breast-explant-mastopexy.svg',
    alt: 'Combined explant and breast lift envelope redraping anatomical diagram',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'inverted-nipple-correction-dubai': {
    src: '/images/illustrations/breast-nipple-projection.svg',
    alt: 'Subareolar ductal and fibrous band release illustration for nipple eversion',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'gynecomastia-surgery-dubai': {
    src: '/images/illustrations/breast-gynecomastia-chest.svg',
    alt: 'Male pectoral border and glandular chest contour illustration for gynecomastia surgery',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },

  // 4. Buttock Surgery & French Butt Reshaping (7)
  'brazilian-butt-lift-bbl-dubai': {
    src: '/images/illustrations/buttock-graft-score.svg',
    alt: 'GRAFT Score gluteal safety zone illustration distinguishing subcutaneous and deep planes',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'buttock-fat-transfer-dubai': {
    src: '/images/illustrations/buttock-subcutaneous-plane.svg',
    alt: 'Subcutaneous gluteal fat transfer layers and ultrasound-guided plane safety diagram',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'intramuscular-buttock-implants-dubai': {
    src: '/images/illustrations/buttock-intramuscular-implant.svg',
    alt: 'Gluteus maximus intramuscular pocket anatomical illustration for gluteal implants',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'biconvex-buttock-implants-dubai': {
    src: '/images/illustrations/buttock-biconvex-profile.svg',
    alt: 'Biconvex gluteal implant anatomical profile and muscle pocket adaptation diagram',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'buttock-lift-dubai': {
    src: '/images/illustrations/buttock-lift-fold.svg',
    alt: 'Posterior superior gluteal suspension and infragluteal fold elevation diagram',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'buttock-reduction-dubai': {
    src: '/images/illustrations/buttock-proportion-reduction.svg',
    alt: 'Lower body proportional sculpting illustration for buttock volume reduction',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'french-butt-reshaping-dubai': {
    src: '/images/treatments/buttocks/buttock-reshaping.jpg',
    alt: 'Minimalist architectural limestone curves illustrating balanced French Butt Reshaping proportion',
    width: 1280,
    height: 896,
    kind: 'editorial-photo',
  },

  // 5. Body Contouring & Liposculpture (13)
  'liposuction-dubai': {
    src: '/images/illustrations/body-vaser-liposuction.svg',
    alt: 'Subdermal adipose layer differentiation diagram for precision liposuction',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'high-definition-liposculpture-dubai': {
    src: '/images/illustrations/body-hd-abdomen.svg',
    alt: 'High-definition abdominal linea alba, semilunaris, and athletic contour shadow diagram',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'male-body-contouring-dubai': {
    src: '/images/illustrations/body-male-v-taper.svg',
    alt: 'Male torso V-taper, pectoral transition, and oblique tapering diagram',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'female-body-contouring-dubai': {
    src: '/images/illustrations/body-female-waist.svg',
    alt: 'Female thoracoabdominal hourglass waist-to-hip transition illustration',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'muscle-definition-fat-grafting-dubai': {
    src: '/images/illustrations/body-muscle-grafting.svg',
    alt: 'Ultrasound-guided intramuscular fat grafting planes for rectus, pectoral, and deltoid contour',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'back-contouring-dubai': {
    src: '/images/illustrations/body-dorsal-latissimus.svg',
    alt: 'Posterior dorsal, scapular, and lumbosacral aesthetic subunit diagram',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'arm-contouring-dubai': {
    src: '/images/illustrations/body-arm-deltoid.svg',
    alt: 'Upper extremity deltoid-to-brachial transition and contouring diagram',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'leg-contouring-dubai': {
    src: '/images/illustrations/body-lower-limb.svg',
    alt: 'Lower extremity medial thigh, knee, and calf proportion guide',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'tummy-tuck-abdominoplasty-dubai': {
    src: '/images/illustrations/body-abdominoplasty-diastasis.svg',
    alt: 'Abdominal rectus diastasis plication and anterior abdominal wall excision diagram',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'mommy-makeover-dubai': {
    src: '/images/illustrations/body-mommy-makeover.svg',
    alt: 'Combined breast and abdominal restorative alignment planning diagram',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'body-lift-dubai': {
    src: '/images/illustrations/body-circumferential-lift.svg',
    alt: 'Circumferential 360-degree lower body suspension plane diagram',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'arm-lift-brachioplasty-dubai': {
    src: '/images/illustrations/body-brachioplasty.svg',
    alt: 'Bicipital groove incision alignment and posterior brachial redraping diagram',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'thigh-lift-cruroplasty-dubai': {
    src: '/images/illustrations/body-cruroplasty.svg',
    alt: 'Medial cruroplasty suspension and Colles fascia anchoring diagram',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },

  // 6. Body Fillers & Contouring (3)
  'hip-dip-correction-fat-transfer-dubai': {
    src: '/images/illustrations/fillers-trochanteric-fat.svg',
    alt: 'Trochanteric depression autologous fat grafting plane illustration',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'hip-dip-correction-fillers-dubai': {
    src: '/images/illustrations/fillers-contour-smoothing.svg',
    alt: 'Non-surgical lateral hip transition smoothing and hyaluronic gel support diagram',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'body-fillers-dubai': {
    src: '/images/treatments/body-fillers/body-fillers-contouring.jpg',
    alt: 'Unbranded translucent glass aesthetic vials arranged on natural linen and travertine stone',
    width: 1280,
    height: 896,
    kind: 'editorial-photo',
  },

  // 7. Female Intimate Surgery (6)
  'labiaplasty-dubai': {
    src: '/images/illustrations/intimate-comfort-symmetry.svg',
    alt: 'Balanced proportion and anatomical comfort illustration for female intimate surgery',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'labia-reduction-dubai': {
    src: '/images/treatments/female-intimate/female-intimate-aesthetics.jpg',
    alt: 'Serene sandstone and linen clinical suite for confidential female intimate consultation in Dubai',
    width: 1280,
    height: 896,
    kind: 'editorial-photo',
  },
  'clitoral-hood-reduction-dubai': {
    src: '/images/illustrations/intimate-prepuce-balance.svg',
    alt: 'Prepuce fold symmetry and neurovascular preservation conceptual diagram',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'female-genital-aesthetic-medicine-and-surgery-dubai': {
    src: '/images/illustrations/intimate-isgaps-regenerative.svg',
    alt: 'ISGAPS multidisciplinary functional and regenerative intimate care framework diagram',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'genital-rejuvenation-dubai': {
    src: '/images/illustrations/intimate-volume-cushioning.svg',
    alt: 'Mucosal hydration and soft-tissue structural support conceptual illustration',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'genital-reconstruction-dubai': {
    src: '/images/illustrations/intimate-perineal-repair.svg',
    alt: 'Post-obstetric and scar-release perineal functional restoration diagram',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },

  // 8. Male Intimate Surgery (1)
  'male-genital-aesthetic-procedures-dubai': {
    src: '/images/treatments/male-intimate/male-intimate-aesthetics.jpg',
    alt: 'Dignified basalt and walnut clinical sanctuary for confidential male intimate consultations in Dubai',
    width: 1280,
    height: 896,
    kind: 'editorial-photo',
  },

  // 9. Energy-Based Treatments (5)
  'laser-treatments-dubai': {
    src: '/images/illustrations/energy-laser-epidermal.svg',
    alt: 'Fractional laser thermal micro-column and epidermal remodeling diagram',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'radiofrequency-treatments-dubai': {
    src: '/images/illustrations/energy-rf-dermal.svg',
    alt: 'Deep dermal and fibroseptal radiofrequency thermal remodeling illustration',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'virtue-rf-dubai': {
    src: '/images/treatments/energy-based/energy-based-devices.jpg',
    alt: 'Modern outpatient dermatology and energy-based aesthetic treatment suite in Dubai',
    width: 1280,
    height: 896,
    kind: 'editorial-photo',
  },
  'ultrasound-based-treatments-dubai': {
    src: '/images/illustrations/energy-hifu-smas.svg',
    alt: 'Micro-focused ultrasound depth diagram targeting SMAS and deep reticular dermis',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'teslaformer-muscle-stimulation-dubai': {
    src: '/images/illustrations/energy-teslaformer-muscle.svg',
    alt: 'Electromagnetic neuromuscular field stimulation diagram for core and pelvic floor toning',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },

  // 10. Reconstructive Surgery (7)
  'reconstructive-breast-surgery-dubai': {
    src: '/images/illustrations/recon-breast-subunit.svg',
    alt: 'Reconstructive breast symmetry, volume restoration, and inframammary subunit diagram',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'skin-cancer-related-nose-reconstruction-dubai': {
    src: '/images/illustrations/recon-nasal-subunits.svg',
    alt: 'Burget nasal aesthetic subunits (dorsum, tip, ala, sidewall) reconstructive diagram',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'skin-cancer-related-ear-reconstruction-dubai': {
    src: '/images/illustrations/recon-auricular-subunits.svg',
    alt: 'Auricular helix, scapha, and conchal reconstructive subunit planning diagram',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'mnt-flap-reconstruction-dubai': {
    src: '/images/illustrations/recon-mnt-flap.svg',
    alt: 'Mastoid-neck turnover (MNT) flap vascular hinge diagram for auricular reconstruction',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'phat-flap-reconstruction-dubai': {
    src: '/images/illustrations/recon-phat-flap.svg',
    alt: 'Postauricular Helix-based Adipodermal-pedicle Turnover (PHAT) flap diagram',
    width: 800,
    height: 600,
    kind: 'anatomical-illustration',
  },
  'hand-surgery-reconstruction-dubai': {
    src: '/images/treatments/reconstructive/reconstructive-consultation.jpg',
    alt: 'Surgical planning bench with stainless calipers and anatomical measuring instruments in Dubai',
    width: 1280,
    height: 896,
    kind: 'editorial-photo',
  },
  'genital-reconstruction-reconstructive-dubai': {
    src: '/images/shared/anatomical-precision.webp',
    alt: 'Architectural light and anatomical symmetry reference representing reconstructive care',
    width: 1200,
    height: 800,
    kind: 'editorial-photo',
  },
}

export function getProcedureImage(procedureSlug: string, categorySlug?: string): ProcedureVisualAsset {
  if (PROCEDURE_IMAGES[procedureSlug]) {
    return PROCEDURE_IMAGES[procedureSlug]
  }
  if (categorySlug && TREATMENT_CATEGORY_IMAGES[categorySlug]) {
    return {
      ...TREATMENT_CATEGORY_IMAGES[categorySlug],
      kind: 'editorial-photo',
    }
  }
  return {
    ...SITE_IMAGES.consultationSuite,
    kind: 'editorial-photo',
  }
}
