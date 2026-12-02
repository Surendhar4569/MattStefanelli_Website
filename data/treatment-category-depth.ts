export interface CategoryAnatomicalPillar {
  structure: string
  structureFr: string
  clinicalRelevance: string
  clinicalRelevanceFr: string
}

export interface CategoryDeepDiveContent {
  slug: string
  anatomicalTitle: string
  anatomicalTitleFr: string
  anatomicalPillars: CategoryAnatomicalPillar[]
  selectionHeading: string
  selectionHeadingFr: string
  selectionParagraphs: string[]
  selectionParagraphsFr: string[]
  recoveryHeading: string
  recoveryHeadingFr: string
  recoveryParagraphs: string[]
  recoveryParagraphsFr: string[]
  plateSrc: string
  plateCaption: string
  plateCaptionFr: string
}

export const CATEGORY_DEEP_DIVE: Record<string, CategoryDeepDiveContent> = {
  'face-surgery': {
    slug: 'face-surgery',
    anatomicalTitle: 'Deep Retaining Ligaments, SMAS & Facial Skeleton',
    anatomicalTitleFr: 'Ligaments de soutien, SMAS et squelette facial',
    anatomicalPillars: [
      {
        structure: 'Periorbital Tarsal Plates & Retaining Ligaments',
        structureFr: 'Tarses palpébraux et ligaments périorbitaires',
        clinicalRelevance:
          'Upper lid dermatochalasis and lower lid fat compartment prominence reflect subtle structural shifts around the orbital rim, requiring conservative sculpting to preserve lid closure and ocular lubrication.',
        clinicalRelevanceFr:
          'L’excès cutané supérieur et les poches graisseuses inférieures dépendent des compartiments orbitaires et imposent une préservation soigneuse de la fonction palpébrale.',
      },
      {
        structure: 'SMAS Fascial Plane & Zygomatic Arch',
        structureFr: 'Plan fascial SMAS et arcade zygomatique',
        clinicalRelevance:
          'Deep facial repositioning releases and suspends the fibromuscular SMAS layer along anatomical vectors rather than over-tensioning the superficial skin envelope.',
        clinicalRelevanceFr:
          'Le repositionnement profond agit sur le plan fibromusculaire SMAS selon des vecteurs anatomiques adaptés sans tension cutanée artificielle.',
      },
      {
        structure: 'Cervicomental Platysma & Mandibular Border',
        structureFr: 'Muscle platysma et rebord mandibulaire',
        clinicalRelevance:
          'Platysmal decussation, submandibular contour, and chin projection together determine cervicomental definition and lateral neck balance.',
        clinicalRelevanceFr:
          'L’angle cervicomentonnier dépend simultanément du muscle platysma, des tissus sous-mentonniers et de la projection osseuse du menton.',
      },
    ],
    selectionHeading: 'Distinguishing Between Facial Procedures',
    selectionHeadingFr: 'Choisir entre les interventions faciales',
    selectionParagraphs: [
      'Patients seeking lower-face or neck refinement often compare isolated neck lifting, full cervicofacial lifting, chin augmentation, and ultrasound-guided jawline fat transfer. During examination, skin elasticity, platysmal banding, bony deficiency, and jowl descent indicate whether soft-tissue suspension, skeletal projection, or volumetric contouring addresses the root cause.',
      'Localized concerns such as upper hooding or auricular prominence are addressed independently through blepharoplasty or otoplasty, avoiding unnecessary intervention in balanced adjacent subunits.',
    ],
    selectionParagraphsFr: [
      'L’examen clinique distingue le relâchement profond du visage, l’excès cervical isolé, le défaut de projection osseuse du menton et la perte de définition mandibulaire.',
      'Des gestes ciblés comme la blépharoplastie ou l’otoplastie permettent de traiter une unité précise tout en respectant l’harmonie globale.',
    ],
    recoveryHeading: 'General Perioperative & Scar Considerations',
    recoveryHeadingFr: 'Suites opératoires et placement cicatriciel',
    recoveryParagraphs: [
      'Incisions in facial surgery are placed along natural anatomical borders—within the supratarsal eyelid crease, postauricular sulcus, or preauricular hairline creases—so healing matures discreetly over time.',
      'Individual recovery progression depends on whether localized eyelid work, skeletal implant placement, or multi-plane facial and cervical dissection was performed. Dr. Stefanelli provides tailored post-operative monitoring and head-elevation guidance rather than generalized timelines.',
    ],
    recoveryParagraphsFr: [
      'Les voies d’abord suivent les plis naturels (sillon palpébral, pli pré- et rétro-auriculaire) pour une maturation cicatricielle discrète.',
      'L’évolution post-opératoire varie selon l’étendue du geste ; un suivi personnalisé est assuré au FMC Medical Center.',
    ],
    plateSrc: '/images/illustrations/face-cervical-platysma.svg',
    plateCaption: 'Cervicomental angle and deep platysmal anatomical planning',
    plateCaptionFr: 'Analyse de l’angle cervicomentonnier et des vecteurs du platysma',
  },

  'non-surgical-facial': {
    slug: 'non-surgical-facial',
    anatomicalTitle: 'Vascular Mapping, Fat Compartments & Mimetic Vectors',
    anatomicalTitleFr: 'Cartographie vasculaire, compartiments graisseux et mimique',
    anatomicalPillars: [
      {
        structure: 'Superficial & Deep Facial Vasculature',
        structureFr: 'Réseaux vasculaires superficiels et profonds',
        clinicalRelevance:
          'Branches of the facial, angular, supraorbital, and supratrochlear arteries lie along predictable anatomical planes that dictate injection depth, cannula diameter, and product placement.',
        clinicalRelevanceFr:
          'Les artères faciale, angulaire et supra-orbitaire suivent des plans anatomiques précis qui guident la profondeur d’injection et le choix de la canule.',
      },
      {
        structure: 'Dynamic Mimetic Muscle Balance',
        structureFr: 'Équilibre des muscles peauciers de la mimique',
        clinicalRelevance:
          'Targeted neuromodulation reduces hyperactive brow depressors or frontalis strain without freezing expressive communication.',
        clinicalRelevanceFr:
          'Une neuromodulation dosée atténue les contractions excessives tout en préservant la mobilité naturelle du regard.',
      },
      {
        structure: 'Dermal Matrix & Subdermal Thread Planes',
        structureFr: 'Matrice dermique et plan sous-cutané des fils tenseurs',
        clinicalRelevance:
          'Hydration boosters, autologous PRP, and resorbable PDO threads act within distinct superficial-to-subdermal layers to support skin quality or mild vector elevation.',
        clinicalRelevanceFr:
          'Biorevitalisants, PRP autologue et fils PDO résorbables interviennent à des profondeurs complémentaires du derme et de l’hypoderme.',
      },
    ],
    selectionHeading: 'Matching Modality to Tissue Change',
    selectionHeadingFr: 'Adapter la technique au mécanisme du vieillissement',
    selectionParagraphs: [
      'Expression lines, volume deflation, textural crepiness, and mild lower-face descent stem from different biological layers. Using dermal fillers to lift heavy tissue where mild suspension or surgical planning is truly warranted can produce puffiness rather than refinement.',
      'Consultation determines whether neuromodulators, cross-linked hyaluronic acid, PDO threads, PRP, or a conservative staged combination aligns cleanly with the patient’s facial anatomy.',
    ],
    selectionParagraphsFr: [
      'Les rides dynamiques, la perte de soutien profond et l’altération de texture cutanée relèvent de plans anatomiques distincts qu’il convient de ne pas confondre.',
      'La consultation permet d’orienter vers la toxine botulique, l’acide hyaluronique, les fils PDO ou le PRP de manière ciblée et mesurée.',
    ],
    recoveryHeading: 'Clinical Safety & Reversible Planning',
    recoveryHeadingFr: 'Sécurité clinique et progressivité',
    recoveryParagraphs: [
      'Minimally invasive facial procedures generally involve brief localized swelling or pinpoint bruising at entry sites. Hyaluronic acid formulations remain enzymatically reversible via hyaluronidase when clinically indicated.',
      'Follow-up reviews allow Dr. Stefanelli to assess tissue integration, symmetry after swelling settles, and whether incremental maintenance is appropriate.',
    ],
    recoveryParagraphsFr: [
      'Les actes non chirurgicaux s’accompagnent généralement d’un œdème ou de légères ecchymoses transitoires aux points d’entrée.',
      'Une visite de contrôle vérifie la symétrie et l’intégration tissulaire après stabilisation.',
    ],
    plateSrc: '/images/illustrations/nonsurgical-neuromodulation.svg',
    plateCaption: 'Facial mimetic muscle vectors and vascular plane awareness',
    plateCaptionFr: 'Vecteurs musculaires et repères vasculaires en médecine esthétique',
  },

  'breast-surgery': {
    slug: 'breast-surgery',
    anatomicalTitle: 'Chest Wall Footprint, Parenchyma & Dual-Plane Relationships',
    anatomicalTitleFr: 'Base thoracique, glande mammaire et plan pectoral',
    anatomicalPillars: [
      {
        structure: 'Breast Base Width & Inframammary Fold',
        structureFr: 'Diamètre de base mammaire et sillon sous-mammaire',
        clinicalRelevance:
          'Thoracic dimensions govern appropriate implant base width or parenchymal shaping so medial cleavage and lateral chest transition remain proportional.',
        clinicalRelevanceFr:
          'La largeur du thorax et la position du sillon sous-mammaire guident le choix du volume ou du remodelage glandulaire.',
      },
      {
        structure: 'Vascular Nipple-Areolar Pedicles',
        structureFr: 'Pédicules vasculaires de la plaque aréolo-mamelonnaire',
        clinicalRelevance:
          'During mastopexy and reduction mammoplasty, preserving reliable dermal and glandular pedicles safeguards nipple viability and sensitivity.',
        clinicalRelevanceFr:
          'Lors d’une mastopexie ou d’une réduction mammaire, le choix du pédicule vise à protéger la vascularisation et la sensibilité aréolaire.',
      },
      {
        structure: 'Periprosthetic Capsule & Pectoralis Major',
        structureFr: 'Capsule périprothétique et grand pectoral',
        clinicalRelevance:
          'In primary augmentation, revision, or explant surgery, evaluating dual-plane coverage and capsular condition guides whether implant exchange, capsulectomy, or concomitant lift is warranted.',
        clinicalRelevanceFr:
          'L’évaluation du muscle grand pectoral et de la capsule guide la stratégie d’augmentation, de capsulectomie ou de retrait avec lifting.',
      },
    ],
    selectionHeading: 'Primary, Revision & Reconstructive Pathways',
    selectionHeadingFr: 'Chirurgie primaire, révision et reconstruction',
    selectionParagraphs: [
      'Breast surgery spans volume enhancement, ptosis elevation (mastopexy), combined augmentation mastopexy, weight-relieving breast reduction, gynecomastia correction, and secondary implant removal with or without capsulectomy.',
      'When significant skin laxity accompanies low volume, placing an implant alone fails to elevate a descended nipple complex; conversely, combining lift and volume demands precise vascular planning reviewed carefully beforehand.',
    ],
    selectionParagraphsFr: [
      'Ce pôle regroupe l’augmentation par implants, le lifting mammaire (mastopexie), les gestes combinés, la réduction, le traitement de la gynécomastie et la chirurgie secondaire des implants.',
      'L’indication repose sur l’équilibre entre volume glandulaire, élasticité cutanée et position du sillon.',
    ],
    recoveryHeading: 'Support Garments & Long-Term Surveillance',
    recoveryHeadingFr: 'Contention post-opératoire et suivi mammaire',
    recoveryParagraphs: [
      'Structured medical support bras stabilize the lower pole and limit early tractional forces on internal sutures and incisions. Screening imaging recommendations (ultrasound or mammography) are reviewed individually before and after breast procedures.',
      'Recovery expectations vary meaningfully between subglandular revision, dual-plane augmentation, and reduction surgery; activity restrictions and scar management are guided step-by-step in clinic follow-ups.',
    ],
    recoveryParagraphsFr: [
      'Le port d’un soutien-gorge médical de contention soutient le pôle inférieur et accompagne la cicatrisation précoce.',
      'La reprise des activités et la surveillance d’imagerie mammaire sont adaptées au cas par cas.',
    ],
    plateSrc: '/images/illustrations/breast-dual-plane.svg',
    plateCaption: 'Dual-plane pectoral pocket and parenchymal support geometry',
    plateCaptionFr: 'Géométrie du plan pectoral et du soutien parenchymateux mammaire',
  },

  'buttock-surgery': {
    slug: 'buttock-surgery',
    anatomicalTitle: 'Gluteal Subcutaneous Safety Zones, Fascia & Muscle Architecture',
    anatomicalTitleFr: 'Plans fessiers sécurisés, fascia et architecture musculaire',
    anatomicalPillars: [
      {
        structure: 'Subcutaneous Plane vs. Subgluteal Danger Zone',
        structureFr: 'Plan sous-cutané et zone profonde à risque',
        clinicalRelevance:
          'Safe autologous fat grafting remains strictly superficial within the subcutaneous tissue; violating the deep gluteal fascia risks injury to major gluteal vessels and the sciatic nerve.',
        clinicalRelevanceFr:
          'Le lipofilling fessier sûr s’effectue exclusivement dans le plan sous-cutané superficiel, à distance des gros vaisseaux et du nerf sciatique.',
      },
      {
        structure: 'Gluteus Maximus Intramuscular Pocket',
        structureFr: 'Loge intramusculaire du grand fessier',
        clinicalRelevance:
          'For patients lacking adequate donor adipose volume, silicone gluteal implants are positioned inside a carefully dissected intramuscular pocket rather than subcutaneously.',
        clinicalRelevanceFr:
          'En l’absence de réserve graisseuse suffisante, les implants fessiers sont placés en situation intramusculaire au sein du grand fessier.',
      },
      {
        structure: 'GRAFT Score Risk Assessment',
        structureFr: 'Évaluation structurée par le GRAFT Score',
        clinicalRelevance:
          'Dr. Stefanelli’s published 2026 research introduces structured gluteal risk scoring integrating patient variables, anatomical planes, and intraoperative ultrasound monitoring.',
        clinicalRelevanceFr:
          'Les travaux publiés par le Dr Stefanelli en 2026 proposent un score d’évaluation anatomique et échographique dédié à la sécurité gluteale.',
      },
    ],
    selectionHeading: 'Understanding French Butt Reshaping vs. Augmentation Alone',
    selectionHeadingFr: 'French Butt Reshaping et proportion globale',
    selectionParagraphs: [
      'A balanced gluteal silhouette depends equally on the surrounding frame: the lumbosacral curve, iliac crest transitions, lateral trochanteric fullness, and infragluteal fold. Overfilling isolated zones without sculpting neighboring fullness disrupts anatomical harmony.',
      'Patients with minimal donor fat may benefit from intramuscular or biconvex implants, while post-weight-loss patients with redundant skin require surgical lifting rather than volume addition alone.',
    ],
    selectionParagraphsFr: [
      'La silhouette fessière dépend étroitement des zones adjacentes : cambrure lombosacrée, hanches latérales et sillon sous-fessier.',
      'Le choix entre lipofilling, implant intramusculaire ou lifting fessier dépend du stock graisseux disponible et de l’élasticité cutanée.',
    ],
    recoveryHeading: 'Pressure Offloading & Vascular Vigilance',
    recoveryHeadingFr: 'Décharge mécanique et vigilance vasculaire',
    recoveryParagraphs: [
      'Following gluteal fat transfer or intramuscular implant placement, avoiding direct prolonged pressure on the posterior buttock protects microvascular graft integration and surgical wound healing.',
      'Dedicated offloading cushions, sleeping posture adjustments, and compression garments over liposuction donor areas are explained precisely prior to surgery.',
    ],
    recoveryParagraphsFr: [
      'La limitation de l’appui direct postérieur protège la survie des greffons graisseux et la cicatrisation après pose d’implant.',
      'Des coussins de décharge, des postures adaptées et des vêtements compressifs pour les zones donneuses sont prescrits sur mesure.',
    ],
    plateSrc: '/images/illustrations/buttock-graft-score.svg',
    plateCaption: 'Gluteal subcutaneous safety plane and GRAFT Score monitoring',
    plateCaptionFr: 'Plan sous-cutané sécurisé et protocole d’évaluation GRAFT Score',
  },

  'body-contouring': {
    slug: 'body-contouring',
    anatomicalTitle: 'Superficial Fascia, Rectus Diastasis & Circumferential Units',
    anatomicalTitleFr: 'Fascia superficiel, diastasis abdominal et unités corporelles',
    anatomicalPillars: [
      {
        structure: 'Dual-Layer Subdermal Adipose Tissue',
        structureFr: 'Tissu adipeux superficiel et profond',
        clinicalRelevance:
          'Differential liposuction respects both superficial fascial planes and deeper storage depots to define natural muscular shadows without dermal irregularity.',
        clinicalRelevanceFr:
          'La liposuccion sélective distingue les couches graisseuses pour révéler les reliefs anatomiques naturels sans irrégularités cutanées.',
      },
      {
        structure: 'Linea Alba & Abdominal Wall Continuity',
        structureFr: 'Ligne blanche et sangle musculaire abdominale',
        clinicalRelevance:
          'Pregnancy and substantial weight fluctuations can widen the linea alba (rectus diastasis), requiring surgical plication during abdominoplasty rather than liposuction alone.',
        clinicalRelevanceFr:
          'Un diastasis des grands droits nécessite une réparation aponévrotique lors de l’abdominoplastie, que la liposuccion seule ne peut corriger.',
      },
      {
        structure: '360-Degree Zones of Adherence',
        structureFr: 'Zones d’adhérence circonférentielles',
        clinicalRelevance:
          'Body lift, brachioplasty, and cruroplasty release redundant tissue across stable fascial anchoring points around the torso, upper arms, and medial thighs.',
        clinicalRelevanceFr:
          'Le bodylift, la brachioplastie et la cruroplastie reposent sur des points d’ancrage fasciaux solides pour éviter la migration cicatricielle.',
      },
    ],
    selectionHeading: 'Choosing Liposculpture vs. Excisional Lifting',
    selectionHeadingFr: 'Liposculpture ou remise en tension cutanée',
    selectionParagraphs: [
      'High-definition liposculpture and ultrasound-guided muscle fat grafting (documented in Dr. Stefanelli’s 2023–2025 PRS and ASJ publications) work best when skin elasticity can contract cleanly over sculpted contours.',
      'Where substantial loose skin or abdominal muscle separation exists—after pregnancies or major weight loss—tummy tuck, mommy makeover, body lift, arm lift, or thigh lift provides definitive structural tightening.',
    ],
    selectionParagraphsFr: [
      'La liposculpture haute définition et le lipofilling musculaire échoguidé requièrent une bonne capacité de rétraction cutanée.',
      'En cas d’excès de peau important ou de diastasis, l’abdominoplastie, le bodylift, la brachioplastie ou la cruroplastie assurent une correction structurelle durable.',
    ],
    recoveryHeading: 'Compression Garments & Phased Mobility',
    recoveryHeadingFr: 'Contention graduée et reprise progressive',
    recoveryParagraphs: [
      'Medical compression garments manage post-operative edema and support skin redraping over newly contoured planes. Early gentle walking supports venous circulation, while core loading waits until fascial repairs stabilize.',
      'Incision care, scar sheeting, and lymphatic drainage referrals are sequenced individually across post-operative visits.',
    ],
    recoveryParagraphsFr: [
      'Le vêtement compressif limite l’œdème et favorise le redrapage cutané ; la marche précoce accompagne la prévention thromboembolique.',
      'Les soins cicatriciels et la reprise des efforts abdominaux sont validés progressivement en consultation.',
    ],
    plateSrc: '/images/illustrations/body-hd-abdomen.svg',
    plateCaption: 'Abdominal aesthetic zones, linea alba, and contouring planes',
    plateCaptionFr: 'Unités esthétiques abdominales, ligne blanche et plans de sculpture',
  },

  'body-fillers-contouring': {
    slug: 'body-fillers-contouring',
    anatomicalTitle: 'Trochanteric Depression & Subcutaneous Gluteal Transition',
    anatomicalTitleFr: 'Dépression trochantérienne et transition fessière latérale',
    anatomicalPillars: [
      {
        structure: 'Iliac Crest to Greater Trochanter Contour',
        structureFr: 'Transition entre crête iliaque et grand trochanter',
        clinicalRelevance:
          'Lateral hip dips reflect individual skeletal spacing between the pelvic crest and femur head along with localized fibrous attachment of the iliotibial tract.',
        clinicalRelevanceFr:
          'Le creux latéral de la hanche (hip dip) traduit l’architecture osseuse pelvienne et les attaches aponévrotiques du tractus ilio-tibial.',
      },
      {
        structure: 'Autologous Fat vs. High-Viscosity Body Hyaluronic Acid',
        structureFr: 'Greffe graisseuse autologue vs acide hyaluronique corporel',
        clinicalRelevance:
          'Both approaches augment the subcutaneous transition laterally; autologous fat provides permanent live tissue integration when donor reserves exist, whereas cross-linked body hyaluronic acid suits lean patients seeking an in-clinic option.',
        clinicalRelevanceFr:
          'Le lipofilling utilise la graisse propre de la patiente, tandis que l’acide hyaluronique corporel offre une option ambulatoire aux morphologies très minces.',
      },
    ],
    selectionHeading: 'Matching Technique to Body Composition',
    selectionHeadingFr: 'Indications selon la réserve adipeuse',
    selectionParagraphs: [
      'Lean individuals with mild trochanteric hollowing and no wish for surgical anesthesia frequently explore macro-molecular hyaluronic acid body fillers.',
      'When subtle liposuction from the waist, flanks, or thighs is already desired, transferring purified autologous fat blends lateral hip dips into a smooth continuous curve.',
    ],
    selectionParagraphsFr: [
      'Les patientes très minces sans réserve graisseuse suffisante s’orientent volontiers vers les fillers corporels résorbables.',
      'Lorsqu’une lipoaspiration ciblée des flancs ou des cuisses est souhaitée, le transfert graisseux autologue corrige le creux de façon durable.',
    ],
    recoveryHeading: 'Volume Longevity & Product Traceability',
    recoveryHeadingFr: 'Durabilité et traçabilité des produits',
    recoveryParagraphs: [
      'Patients receiving body fillers should expect gradual enzymatic biodegradation over time and receive full product batch traceability. Avoiding excessive pressure over fresh filler or fat depots aids even integration.',
      'Staged assessments ensure proportion without overcorrection.',
    ],
    recoveryParagraphsFr: [
      'Les produits résorbables assurent une correction modulable et traçable, nécessitant d’éviter toute compression excessive en phase initiale.',
      'Un contrôle programmé permet d’évaluer l’harmonie de la courbe latérale.',
    ],
    plateSrc: '/images/illustrations/fillers-trochanteric-fat.svg',
    plateCaption: 'Trochanteric soft-tissue transition and lateral hip harmonization',
    plateCaptionFr: 'Harmonisation du creux trochantérien et de la ligne latérale',
  },

  'female-intimate-surgery': {
    slug: 'female-intimate-surgery',
    anatomicalTitle: 'Pudendal Neurovascular Integrity & Vulvovaginal Subunits',
    anatomicalTitleFr: 'Préservation neurovasculaire et unités anatomiques vulvaires',
    anatomicalPillars: [
      {
        structure: 'Labia Minora Border & Clitoral Prepuce Harmony',
        structureFr: 'Petites lèvres et harmonie du capuchon clitoridien',
        clinicalRelevance:
          'Balanced intimate surgery evaluates both the labia minora and dorsal hood together so functional overhang is not created accidentally during reduction.',
        clinicalRelevanceFr:
          'L’analyse conjointe des petites lèvres et du prépuce clitoridien évite toute dysharmonie résiduelle ou gêne vestimentaire.',
      },
      {
        structure: 'Dorsal Clitoral Nerve Preservation',
        structureFr: 'Respect de l’innervation sensitive dorsale',
        clinicalRelevance:
          'Detailed anatomical understanding safeguards sensory innervation along the lateral and dorsal clitoral complex throughout every surgical or medical intervention.',
        clinicalRelevanceFr:
          'La maîtrise des trajets nerveux sensitifs protège intégralement le confort et la sensibilité physiologique.',
      },
      {
        structure: 'Perineal Body & Mucosal Hydration',
        structureFr: 'Corps périnéal et trophicité muqueuse',
        clinicalRelevance:
          'Post-obstetric scarring, perineal laxity, and tissue thinning can cause persistent physical discomfort during exercise or daily activities, addressed via ISGAPS multidisciplinary principles.',
        clinicalRelevanceFr:
          'Les séquelles obstétricales, cicatrices épisiotomiques et sécheresses tissulaires relèvent d’une approche fonctionnelle et régénérative.',
      },
    ],
    selectionHeading: 'Functional Comfort & Regenerative Options',
    selectionHeadingFr: 'Confort fonctionnel et médecine régénérative',
    selectionParagraphs: [
      'As Secretary of the International Society of Genital Aesthetic and Pelvic Surgery (ISGAPS), Dr. Stefanelli treats aesthetic, functional, and reconstructive genital concerns within a respectful, strictly confidential framework.',
      'Depending on examination findings, care may involve conservative surgical trimming or wedge shaping, scar release, autologous fat/PRP biostimulation, or tailored hyaluronic acid mucosal support.',
    ],
    selectionParagraphsFr: [
      'Secrétaire de la société internationale ISGAPS, le Dr Stefanelli aborde ces demandes dans un cadre médical strictement confidentiel et bienveillant.',
      'Les options associent gestes chirurgicaux précis, libération cicatricielle ou thérapies régénératrices selon le bilan anatomique.',
    ],
    recoveryHeading: 'Discreet Hygiene, Clothing & Physical Rest',
    recoveryHeadingFr: 'Hygiène douce, confort vestimentaire et repos pelvien',
    recoveryParagraphs: [
      'Absorbable fine sutures minimize stitch-removal discomfort, while breathable cotton garments and gentle hygiene protocols support calm mucosal healing.',
      'Avoidance of high-friction cycling, horseback riding, swimming, and intimate friction is observed until mucosal healing is confirmed in follow-up.',
    ],
    recoveryParagraphsFr: [
      'Les sutures fines résorbables, le port de sous-vêtements amples en coton et une hygiène douce favorisent une cicatrisation muqueuse rapide.',
      'Les activités avec friction pelvienne sont différées jusqu’à validation clinique.',
    ],
    plateSrc: '/images/illustrations/intimate-comfort-symmetry.svg',
    plateCaption: 'Balanced anatomical comfort and neurovascular respect in intimate care',
    plateCaptionFr: 'Respect anatomique, confort fonctionnel et préservation sensitive',
  },

  'male-intimate-surgery': {
    slug: 'male-intimate-surgery',
    anatomicalTitle: 'Tunica Albuginea, Neurovascular Bundle & Scrotal Relations',
    anatomicalTitleFr: 'Enveloppes anatomiques, faisceau neurovasculaire et proportion',
    anatomicalPillars: [
      {
        structure: 'Dorsal Neurovascular Anatomy & Suspensory Relationships',
        structureFr: 'Faisceau neurovasculaire dorsal et repères ligamentaires',
        clinicalRelevance:
          'Any evaluation in male genital aesthetic care places preservation of erectile mechanics, urinary function, and tactile sensation ahead of purely cosmetic modification.',
        clinicalRelevanceFr:
          'Toute démarche médicale dans ce domaine subordonne la forme à l’intégrité complète des fonctions érectile, urinaire et sensitive.',
      },
      {
        structure: 'Suprapubic Fat Pad & Subdermal Shaft Girth Plane',
        structureFr: 'Pannicule sus-pubien et plan sous-cutané superficiel',
        clinicalRelevance:
          'In selected patients, excess suprapubic fat visually conceals existing length, while non-surgical girth or cosmetic contouring options require realistic explanation of contour durability and migration risk.',
        clinicalRelevanceFr:
          'Un excès adipeux sus-pubien peut masquer visuellement les proportions naturelles ; les options esthétiques font l’objet d’une information objective.',
      },
    ],
    selectionHeading: 'Discreet Individual Consultation & Expectation Alignment',
    selectionHeadingFr: 'Consultation confidentielle et évaluation réaliste',
    selectionParagraphs: [
      'Male genital aesthetic concerns are evaluated privately in direct consultation, clarifying the distinction between normal anatomical variation, aesthetic enhancement possibilities, and functional preservation.',
      'Non-surgical vs. minor surgical options—and their exact clinic availability and medical suitability—are reviewed candidly on an individual basis.',
    ],
    selectionParagraphsFr: [
      'Les demandes masculines sont reçues en toute discrétion pour distinguer variation physiologique normale et indications thérapeutiques pertinentes.',
      'La faisabilité exacte et les limites de chaque protocole sont exposées avec clarté au cabinet.',
    ],
    recoveryHeading: 'Confidentiality & Clinical Follow-Up',
    recoveryHeadingFr: 'Confidentialité et suivi médical rigoureux',
    recoveryParagraphs: [
      'Strict patient privacy is maintained from booking through post-procedure follow-up. Written aftercare instructions and physical activity pauses are provided clearly after clinical assessment.',
    ],
    recoveryParagraphsFr: [
      'Une confidentialité absolue encadre la prise de rendez-vous et les visites de contrôle.',
    ],
    plateSrc: '/images/treatments/male-intimate/male-intimate-aesthetics.webp',
    plateCaption: 'Private discreet clinical consultation setting in Dubai',
    plateCaptionFr: 'Cadre de consultation confidentiel et spécialisé à Dubaï',
  },

  'energy-based-treatments': {
    slug: 'energy-based-treatments',
    anatomicalTitle: 'Target Depth Discrimination: Epidermis, Dermis, SMAS & Muscle',
    anatomicalTitleFr: 'Profondeurs d’action : épiderme, derme, SMAS et muscle',
    anatomicalPillars: [
      {
        structure: 'Epidermal Pigment & Superficial Resurfacing',
        structureFr: 'Épiderme superficiel et remodelage laser',
        clinicalRelevance:
          'Targeted laser wavelengths interact selectively with melanin, hemoglobin, or water chromophores, requiring strict parameter adjustment for Fitzpatrick IV–VI skin phototypes common in Dubai.',
        clinicalRelevanceFr:
          'Les longueurs d’onde laser ciblent mélanine, eau ou hémoglobine et nécessitent un réglage précis selon le phototype cutané.',
      },
      {
        structure: 'Reticular Dermis & Microneedling Radiofrequency',
        structureFr: 'Derme réticulaire et radiofréquence fractionnée',
        clinicalRelevance:
          'Controlled radiofrequency thermal zones (including microneedling RF protocols) stimulate neocollagenesis and dermal remodeling with customizable needle depths.',
        clinicalRelevanceFr:
          'La radiofréquence et le microneedling RF stimulent le remodelage collagénique dermique à profondeur contrôlée.',
      },
      {
        structure: 'SMAS (Ultrasound) & Neuromuscular Unit (FMS)',
        structureFr: 'Plan SMAS (ultrasons) et unités motrices (FMS)',
        clinicalRelevance:
          'Focused ultrasound delivers discrete thermal coagulation points at deeper fibrous layers, whereas functional magnetic stimulation induces supramaximal muscle contractions without cutaneous heating.',
        clinicalRelevanceFr:
          'Les ultrasons focalisés ciblent les plans fibreux profonds tandis que la stimulation électromagnétique sollicite la contraction musculaire.',
      },
    ],
    selectionHeading: 'Selecting Non-Invasive Technology With Clinical Realism',
    selectionHeadingFr: 'Choisir la technologie adaptée sans surenchère',
    selectionParagraphs: [
      'Energy-based platforms complement surgical and injectable treatments for mild laxity, texture irregularities, early scars, or muscle toning, yet cannot replicate excisional surgery when major skin redundancy is present.',
      'Exact device platform availability and protocol suitability (such as Virtue RF, laser resurfacing, HIFU, or TeslaFormer) are verified during clinic assessment in Dubai.',
    ],
    selectionParagraphsFr: [
      'Les plateformes énergétiques complètent harmonieusement la chirurgie sur la qualité cutanée et le tonus, sans remplacer un geste d’exérèse en cas de relâchement majeur.',
      'La disponibilité exacte des dispositifs et le nombre de séances requis sont précisés en consultation.',
    ],
    recoveryHeading: 'Photoprotection & Cumulative Remodeling',
    recoveryHeadingFr: 'Photoprotection et remodelage biologique progressif',
    recoveryParagraphs: [
      'High-UV climate exposure in Dubai makes strict broad-spectrum photoprotection essential before and after thermal or laser skin protocols to guard against post-inflammatory hyperpigmentation.',
      'Biological collagen remodeling develops gradually over subsequent weeks rather than instantaneously.',
    ],
    recoveryParagraphsFr: [
      'Dans le climat ensoleillé de Dubaï, une photoprotection stricte prévient tout rebond pigmentaire après traitement thermique ou laser.',
      'Le renouvellement collagénique s’exprime progressivement au fil des semaines.',
    ],
    plateSrc: '/images/illustrations/energy-rf-dermal.svg',
    plateCaption: 'Layered energy depth targeting across dermis, SMAS, and musculature',
    plateCaptionFr: 'Ciblage sélectif par couches : derme, fascia profond et muscle',
  },

  'reconstructive-surgery': {
    slug: 'reconstructive-surgery',
    anatomicalTitle: 'Aesthetic Subunits, Vascular Pedicles & Functional Restoration',
    anatomicalTitleFr: 'Sous-unités esthétiques, lambeaux vasculaires et fonction',
    anatomicalPillars: [
      {
        structure: 'Burget Facial & Auricular Subunits',
        structureFr: 'Sous-unités esthétiques nasales et auriculaires',
        clinicalRelevance:
          'Oncologic excision on the nose or ear restores form best when scars align along natural subunit borders and missing tissue is replaced with color- and texture-matched adjacent skin.',
        clinicalRelevanceFr:
          'La reconstruction après exérèse tumorale respecte les frontières naturelles du nez et de l’oreille pour dissimuler les cicatrices.',
      },
      {
        structure: 'Published Local Turnover Flaps (MNT & PHAT)',
        structureFr: 'Lambeaux de retournement décrits (MNT et PHAT)',
        clinicalRelevance:
          'Dr. Stefanelli developed and published the Mastoid-Neck Turnover (MNT) flap and Postauricular Helix-based Adipodermal-pedicle Turnover (PHAT) flap for single-stage auricular reconstruction.',
        clinicalRelevanceFr:
          'Le Dr Stefanelli a décrit et publié les lambeaux MNT (2015) et PHAT (2016) dédiés à la reconstruction auriculaire.',
      },
      {
        structure: 'Oncologic Breast, Hand & Perineal Repair',
        structureFr: 'Réparation mammaire, chirurgie de la main et périnée',
        clinicalRelevance:
          'Restoring breast mound symmetry after mastectomy, tendon and nerve continuity in the hand, or mucosal comfort after trauma follows multidisciplinary reconstructive discipline.',
        clinicalRelevanceFr:
          'Chaque reconstruction — mammaire, de la main ou périnéale — associe sécurité vasculaire, restauration fonctionnelle et équilibre esthétique.',
      },
    ],
    selectionHeading: 'Customizing Reconstructive Strategy to Defect Geometry',
    selectionHeadingFr: 'Adapter le lambeau à la perte de substance',
    selectionParagraphs: [
      'No single reconstructive technique fits every defect. Small superficial skin lesions may heal cleanly with direct closure or full-thickness skin grafts, whereas composite defects exposing cartilage, bone, or tendon demand reliable local flaps or staged microvascular reconstruction.',
      'Reconstructive cases benefit from multidisciplinary review alongside dermatologic surgeons, oncologists, or orthopedic specialists where indicated.',
    ],
    selectionParagraphsFr: [
      'Selon la taille, la profondeur et la localisation de la perte de substance, le choix s’oriente vers une suture directe, une greffe ou un lambeau local vascularisé.',
      'Les dossiers oncologiques ou complexes s’inscrivent dans une coordination multidisciplinaire rigoureuse.',
    ],
    recoveryHeading: 'Flap Monitoring & Phased Rehabilitation',
    recoveryHeadingFr: 'Surveillance vasculaire et rééducation',
    recoveryParagraphs: [
      'Close early post-operative observation monitors flap perfusion, wound edge tension, and protective splinting (particularly in hand or auricular reconstruction).',
      'Scar maturation protocols, contralateral breast symmetrization if needed, and functional physiotherapy are planned around healing milestones.',
    ],
    recoveryParagraphsFr: [
      'Le suivi initial surveille la vitalité des lambeaux, les immobilisations protectrices et la qualité cicatricielle.',
      'Des retouches secondaires ou séances de rééducation peuvent compléter le résultat selon l’évolution.',
    ],
    plateSrc: '/images/illustrations/recon-phat-flap.svg',
    plateCaption: 'Published PHAT auricular reconstructive flap vascular architecture',
    plateCaptionFr: 'Architecture vasculaire du lambeau PHAT publié pour l’oreille',
  },
}
