export interface CategoryEditorialSection {
  heading: string
  headingFr: string
  paragraphs: string[]
  paragraphsFr: string[]
}

export interface CategoryEditorialContent {
  slug: string
  introParagraph: string
  introParagraphFr: string
  sections: CategoryEditorialSection[]
  closingParagraph: string
  closingParagraphFr: string
  metaDescription: string
  metaDescriptionFr: string
}

export const TREATMENT_EDITORIAL: Record<string, CategoryEditorialContent> = {
  'face-surgery': {
    slug: 'face-surgery',
    metaDescription:
      'Facial plastic surgery in Dubai by Dr. Matt Stefanelli: facelift, neck lift, blepharoplasty, otoplasty, chin implants, and jawline fat transfer.',
    metaDescriptionFr:
      'Chirurgie esthetique du visage a Dubaï par le Dr Matt Stefanelli : lifting, cou, blepharoplastie, otoplastie, implants faciaux et transfert graisseux.',
    introParagraph:
      'Facial plastic surgery addresses structural laxity, orbital heaviness, skeletal asymmetry, and age-related volume shifts across the upper, middle, and lower face. Rather than pulling skin tightly across bone, contemporary surgical anatomy repositions deeper soft-tissue layers so natural expression remains intact.',
    introParagraphFr:
      'La chirurgie du visage corrige le relâchement profond, les paupières lourdes et les déséquilibres du profil en respectant l’expressivité naturelle.',
    sections: [
      {
        heading: 'Structural Aging & Anatomical Layers',
        headingFr: 'Vieillissement structurel et plans anatomiques',
        paragraphs: [
          'With time, facial retaining ligaments gradually relax while malar fat pads descend and mandibular contours soften along the jawline and neck. Skin-only tightening cannot correct deeper descent and often introduces unnatural lateral tension around the ears or mouth.',
          'Surgical facial planning therefore distinguishes superficial skin quality from the superficial musculoaponeurotic system (SMAS), platysma muscle, and underlying facial skeleton. Restoring proportion depends on identifying which layer contributes most to heaviness, jowling, or profile imbalance.'
        ],
        paragraphsFr: [
          'Avec le temps, les ligaments de soutien se relâchent et modifient l’ovale du visage ainsi que le cou.',
          'L’analyse chirurgicale distingue la peau, le plan profond SMAS et le relief osseux afin d’adapter chaque geste avec précision.'
        ]
      },
      {
        heading: 'Individual Surgical Considerations',
        headingFr: 'Considérations cliniques individuelles',
        paragraphs: [
          'Some patients present primarily with upper or lower eyelid fullness or prominent ears, requiring localized procedures such as blepharoplasty or otoplasty. Others require submental neck work, structural chin or malar implants, or targeted volumetric restoration along the mandibular angle.',
          'Candidacy depends on medical history, skin elasticity, bony projection, smoking cessation, and realistic expectations regarding scarring and social recovery time, which are assessed individually in consultation.'
        ],
        paragraphsFr: [
          'Selon l’indication, une intervention ciblée comme la blépharoplastie ou l’otoplastie suffit, tandis que d’autres cas nécessitent une prise en charge cervicofaciale plus complète.',
          'L’indication repose toujours sur l’examen clinique, la qualité tissulaire et les antécédents médicaux.'
        ]
      },
      {
        heading: 'Documented Anatomical Background',
        headingFr: 'Parcours académique en anatomie faciale',
        paragraphs: [
          'Certified by the Collège Français de Chirurgie Plastique (CFCPRE) and Fellow of the European Board (FEBOPRAS), Dr. Matt Stefanelli also teaches clinical facial anatomy internationally through iClass Anatomy and IDISSECT workshops. In 2024, he co-authored peer-reviewed research in PRS Global Open examining ultrasound-guided masseteric fat transfer for jawline definition.'
        ],
        paragraphsFr: [
          'Certifié CFCPRE et FEBOPRAS, le Dr Matt Stefanelli enseigne l’anatomie faciale via iClass Anatomy et a copublié en 2024 une étude sur la définition de la mâchoire sous guidage échographique.'
        ]
      }
    ],
    closingParagraph:
      'Every facial surgical plan is tailored following an in-person clinical examination of bone structure, skin envelope, and dynamic expression at FMC Medical Center in Dubai.',
    closingParagraphFr:
      'Chaque projet chirurgical facial est établi après un examen clinique complet au FMC Medical Center à Dubaï.'
  },
  'non-surgical-facial': {
    slug: 'non-surgical-facial',
    metaDescription:
      'Non-surgical facial treatments in Dubai with Dr. Matt Stefanelli: dermal fillers, botulinum toxin, PDO threads, PRP, and skin quality bio-remodeling.',
    metaDescriptionFr:
      'Médecine esthétique du visage à Dubaï par le Dr Matt Stefanelli : acide hyaluronique, toxine botulique, fils PDO, PRP et qualité de peau.',
    introParagraph:
      'Non-surgical facial treatments offer measured options for softening dynamic lines, supporting mild volume loss, improving dermal hydration, and addressing early tissue laxity without incisions or general anesthesia. Clinical safety in this domain relies directly on precise knowledge of facial vascular planes.',
    introParagraphFr:
      'La médecine esthétique du visage corrige les rides d’expression, la perte de volume modérée et la qualité cutanée sans chirurgie, en s’appuyant sur une maîtrise stricte de l’anatomie vasculaire.',
    sections: [
      {
        heading: 'Anatomy First in Minimally Invasive Care',
        headingFr: 'Priorité anatomique et sécurité vasculaire',
        paragraphs: [
          'Across the forehead, temples, tear troughs, lips, and neck, major arterial branches travel within specific fascial layers. Even routine injectable or thread treatments carry preventable complications if product rheology, cannula choice, or injection depth are misjudged.',
          'Effective facial harmonization preserves natural animation. Neuromodulators calm overactive muscular vectors, hyaluronic acid restores deep compartmental support, and collagen-stimulating treatments focus on dermal quality rather than visible artificial fullness.'
        ],
        paragraphsFr: [
          'Les zones périorbitaires, temporales et péribuccales abritent des trajets vasculaires précis exigeant un contrôle rigoureux de la profondeur d’injection.',
          'L’objectif est de préserver l’expressivité naturelle plutôt que d’ajouter un volume excessif.'
        ]
      },
      {
        heading: 'Clinical Evaluation & Maintenance Considerations',
        headingFr: 'Évaluation clinique et entretien',
        paragraphs: [
          'Non-surgical options provide temporary biological integration ranging from several months for neuromodulators and PDO threads to longer durations for structural fillers. When substantial skin laxity is present, surgical lifting remains more appropriate than escalating filler volume.',
          'Each session follows a stepwise facial assessment weighing skin thickness, previous product history, and individual downtime preferences.'
        ],
        paragraphsFr: [
          'Ces actes nécessitent un entretien régulier et ne remplacent pas une chirurgie lorsque le relâchement cutané est avancé.',
          'Le plan de soin tient compte de l’historique d’injections et de l’épaisseur cutanée.'
        ]
      },
      {
        heading: 'Contribution to International Injection Safety',
        headingFr: 'Engagement dans l’enseignement anatomique',
        paragraphs: [
          'As Co-founder and Scientific Director of iClass Anatomy alongside Prof. Christian Dumontier, Dr. Matt Stefanelli trains physicians globally in cadaver-based danger-zone mapping and ultrasound visualization. He also co-authored a 2024 clinical series in Skin Research and Technology investigating absorbable braided PDO threads for horizontal neck creases.'
        ],
        paragraphsFr: [
          'Codirecteur scientifique d’iClass Anatomy, le Dr Stefanelli forme les médecins aux zones à risque anatomiques et a copublié en 2024 une série sur les fils PDO cervicaux.'
        ]
      }
    ],
    closingParagraph:
      'During consultation, non-surgical therapies may be planned independently or as complementary skin-quality support alongside facial procedures.',
    closingParagraphFr:
      'En consultation, ces traitements peuvent être proposés seuls ou en complément d’une approche chirurgicale.'
  },
  'breast-surgery': {
    slug: 'breast-surgery',
    metaDescription:
      'Breast surgery in Dubai by Dr. Matt Stefanelli: breast augmentation, mastopexy lift, reduction, explant capsulectomy, reconstruction, and gynecomastia.',
    metaDescriptionFr:
      'Chirurgie mammaire à Dubaï avec le Dr Matt Stefanelli : augmentation, lifting, réduction, explantation, reconstruction et gynécomastie.',
    introParagraph:
      'Breast surgery encompasses both aesthetic refinement and functional or reconstructive restoration. Patient needs range from enhancing upper-pole volume or lifting descended glandular tissue to relieving symptomatic heaviness, reconstructing post-oncologic defects, or safely removing older implants.',
    introParagraphFr:
      'La chirurgie mammaire associe esthétique, confort fonctionnel et reconstruction, allant de l’augmentation ou la mastopexie au retrait d’implants et au traitement de la gynécomastie.',
    sections: [
      {
        heading: 'Balancing Proportion, Ptosis & Tissue Health',
        headingFr: 'Équilibre des volumes et qualité tissulaire',
        paragraphs: [
          'Chest wall geometry, breast base width, skin recoil, and parenchymal density vary significantly from one patient to another. Augmentation relies on matching implant profile and pocket plane (dual-plane or subfascial) to native thorax proportions rather than choosing arbitrary implant volumes.',
          'When tissue descent is present—common after pregnancy, breastfeeding, or weight fluctuation—mastopexy reshapes the glandular mound and repositions the nipple-areolar complex, with or without an implant depending on existing volume.'
        ],
        paragraphsFr: [
          'La largeur thoracique, l’élasticité cutanée et la densité glandulaire déterminent le choix du plan opératoire et du volume adapté.',
          'En cas de ptôse, le lifting mammaire repositionne la glande et l’aréole de manière durable.'
        ]
      },
      {
        heading: 'Implant Transition, Reduction & Male Chest Care',
        headingFr: 'Explantation, réduction et gynécomastie',
        paragraphs: [
          'Women experiencing capsular contracture, implant rupture, or wishing to return to native breast tissue may seek explant surgery with total or en-bloc capsulectomy, often paired with a lift to refine breast shape.',
          'Separately, breast reduction eases chronic neck, shoulder, and posture strain caused by macromastia, while male gynecomastia surgery removes excess fibroglandular and adipose chest volume for a flatter thoracic contour.'
        ],
        paragraphsFr: [
          'Le retrait d’implants avec capsulectomie permet de traiter les coques ou de retrouver une poitrine naturelle, parfois associé à un lifting.',
          'La réduction mammaire soulage les douleurs dorsales, tandis que la cure de gynécomastie corrige l’excès thoracique masculin.'
        ]
      },
      {
        heading: 'European Surgical Training & Hospital Standards',
        headingFr: 'Formation européenne et sécurité hospitalière',
        paragraphs: [
          'Drawing on French and European board certification (CFCPRE and FEBOPRAS) and reconstructive training, Dr. Matt Stefanelli performs inpatient breast operations in accredited Dubai surgical facilities such as Quttainah Specialized Hospital following clinical evaluation at FMC Medical Center.'
        ],
        paragraphsFr: [
          'Fort de sa double certification CFCPRE et FEBOPRAS, le Dr Stefanelli réalise ses interventions mammaires au sein d’établissements hospitaliers accrédités à Dubaï.'
        ]
      }
    ],
    closingParagraph:
      'Surgical planning covers scar placement, breast imaging considerations, and post-operative support garments tailored to each patient’s anatomy and lifestyle.',
    closingParagraphFr:
      'La consultation aborde précisément le choix cicatriciel, le suivi radiologique et la convalescence adaptée à chaque patiente.'
  },
  'buttock-surgery': {
    slug: 'buttock-surgery',
    metaDescription:
      'Buttock reshaping in Dubai with Dr. Matt Stefanelli: #FrenchButtReshaping, ultrasound-guided fat transfer, gluteal implants, lift, and GRAFT Score safety.',
    metaDescriptionFr:
      'Remodelage des fesses à Dubaï par le Dr Matt Stefanelli : French Butt Reshaping, lipofilling échoguidé, implants fessiers et score GRAFT.',
    introParagraph:
      'Gluteal contouring addresses volume deficits, asymmetry, hip-to-waist transitions, or skin laxity following weight loss. Modern gluteal surgery places strict priority on anatomical safety planes alongside proportionate, athletic-looking contours.',
    introParagraphFr:
      'La chirurgie fessière vise à restaurer le volume, corriger une asymétrie ou retendre un excès cutané, avec une priorité absolue donnée aux protocoles de sécurité anatomique.',
    sections: [
      {
        heading: 'Subcutaneous Anatomy & Proportion Over Exaggeration',
        headingFr: 'Anatomie sous-cutanée et harmonie des proportions',
        paragraphs: [
          'A balanced posterior silhouette depends just as much on the surrounding waist, sacral triangle, and lateral thighs as on gluteal projection itself. Disproportionate grafting ignores pelvic framing and compromises tissue compliance.',
          'When autologous fat transfer (Brazilian Butt Lift or French Butt Reshaping) is performed, contemporary international safety standards confine lipoinjection strictly to the superficial subcutaneous fat plane above the gluteal fascia, protecting deep submuscular and gluteal vessels.'
        ],
        paragraphsFr: [
          'L’équilibre de la silhouette repose sur l’harmonie entre la taille, les hanches et le galbe fessier plutôt que sur un volume excessif.',
          'Lors d’un transfert graisseux, l’injection strictement sous-cutanée préserve les structures vasculaires profondes.'
        ]
      },
      {
        heading: 'Clinical Evaluation & Surgical Recovery',
        headingFr: 'Évaluation et récupération',
        paragraphs: [
          'Patients with sufficient localized donor fat are evaluated for liposculpture-assisted gluteal fat transfer, whereas very lean individuals without donor fat reserves may explore intramuscular or biconvex silicone gluteal implants.',
          'Patients presenting predominantly with descended skin folds after major weight loss are assessed for surgical buttock lift excision or reduction rather than volume addition. Regardless of the surgical plan, post-operative recovery requires avoiding direct sitting pressure on grafted or implanted zones for two to three weeks and adhering to supportive compression garments.'
        ],
        paragraphsFr: [
          'Les patientes disposant de réserves graisseuses peuvent bénéficier d’un lipofilling, tandis que les silhouettes très minces relèvent plutôt d’implants fessiers.',
          'En cas de relâchement cutané important, un lifting ou une réduction fessière est envisagé avec une protection stricte de l’appui assis durant la cicatrisation.'
        ]
      },
      {
        heading: 'Published Safety Leadership (GRAFT Score 2026)',
        headingFr: 'Travaux scientifiques sur la sécurité (GRAFT Score)',
        paragraphs: [
          'Dr. Matt Stefanelli is known for his #FrenchButtReshaping approach and serves as co-author of the 2026 paper "Global Risk Assessment for Fat Transfer (GRAFT Score)" published in Plastic and Reconstructive Surgery (PMID: 42044304), contributing structured risk stratification to international adipose grafting protocols.'
        ],
        paragraphsFr: [
          'Auteur du protocole #FrenchButtReshaping, le Dr Stefanelli a copublié en 2026 dans Plastic and Reconstructive Surgery le score de référence GRAFT Score (PMID : 42044304).'
        ]
      }
    ],
    closingParagraph:
      'Donor-fat availability, ultrasound tissue thickness, and realistic post-operative offloading schedules are carefully verified before any gluteal procedure is scheduled.',
    closingParagraphFr:
      'La qualité des zones donneuses et les consignes de récupération postopératoire sont évaluées en détail avant toute indication.'
  },
  'body-contouring': {
    slug: 'body-contouring',
    metaDescription:
      'Body contouring in Dubai by Dr. Matt Stefanelli: Total Definer HD liposculpture, VASER liposuction, tummy tuck, mommy makeover, and post-weight-loss lifts.',
    metaDescriptionFr:
      'Remodelage corporel à Dubaï avec le Dr Matt Stefanelli : liposculpture HD, liposuccion, abdominoplastie, mommy makeover et lifting corporel.',
    introParagraph:
      'Body contouring covers procedures ranging from focal subcutaneous fat sculpting to comprehensive surgical tightening of stretched abdominal, arm, thigh, and circumferential trunk skin after pregnancy or major weight reduction.',
    introParagraphFr:
      'Le remodelage corporel regroupe la liposculpture ciblée et les chirurgies d’excès cutané après grossesse ou perte de poids importante.',
    sections: [
      {
        heading: 'Fat Sculpting vs Skin Excision',
        headingFr: 'Liposculpture versus résection cutanée',
        paragraphs: [
          'Selecting the right body procedure begins with assessing skin elasticity alongside underlying muscle tone. When skin tone remains firm over stubborn fat pockets, VASER ultrasound-assisted liposuction or high-definition liposculpture can refine muscular transitions across the abdomen, back, arms, and lower limbs.',
          'Conversely, when diastasis recti, apron skin overhang, or post-bariatric laxity prevents smooth retraction, surgical excision procedures—including abdominoplasty, brachioplasty, thigh lift, circumferential body lift, or combined Mommy Makeover protocols—restore structural tightness.'
        ],
        paragraphsFr: [
          'Lorsque la peau reste tonique, la liposuccion ou la liposculpture haute définition suffisent à révéler les reliefs musculaires.',
          'En présence d’un tablier abdominal, d’un diastasis ou d’un excès cutané important, l’abdominoplastie ou les liftings corporels s’imposent.'
        ]
      },
      {
        heading: 'Peer-Reviewed Research in Dynamic Liposculpture & Safety',
        headingFr: 'Publications en liposculpture dynamique et prévention',
        paragraphs: [
          'Dr. Matt Stefanelli co-authored the three-part Dynamic Definition Liposculpture series (Back, Lower Limb, and Arms) in PRS Global Open (2023), two 2025 Aesthetic Surgery Journal Open Forum studies on posterior trunk muscular definition and stabilized hypochlorous acid infection prophylaxis across 1,902 grafted muscle groups, as well as the 2026 GRAFT Score framework.'
        ],
        paragraphsFr: [
          'Le Dr Stefanelli a copublié la trilogie sur la liposculpture dynamique dans PRS Global Open (2023) ainsi que des travaux majeurs sur la définition dorsale et la prévention infectieuse dans ASJ Open Forum (2025).'
        ]
      },
      {
        heading: 'Recovery Planning & Individual Readiness',
        headingFr: 'Préparation et récupération postopératoire',
        paragraphs: [
          'Body contouring is not a substitute for weight management. Optimal candidacy requires weight stability, balanced nutrition, realistic scar acceptance on excisional lifts, and commitment to compression garments and structured lymphatic recovery.'
        ],
        paragraphsFr: [
          'Ces interventions nécessitent un poids stable et impliquent le port de vêtements compressifs et un suivi postopératoire rigoureux.'
        ]
      }
    ],
    closingParagraph:
      'During consultation, Dr. Stefanelli evaluates muscle integrity, adipose distribution, and skin recoil to distinguish subtle liposculpture cases from excisional body lift needs.',
    closingParagraphFr:
      'La consultation permet de choisir objectivement entre une sculpture par liposuccion et un geste d’exérèse cutanée.'
  },
  'body-fillers-contouring': {
    slug: 'body-fillers-contouring',
    metaDescription:
      'Body fillers and hip-dip correction in Dubai with Dr. Matt Stefanelli: autologous fat grafting and biocompatible hyaluronic acid body volumizers.',
    metaDescriptionFr:
      'Comblement corporel et correction des hip dips à Dubaï : lipofilling autologue ou acide hyaluronique corporel avec le Dr Matt Stefanelli.',
    introParagraph:
      'Localized contour depressions—most noticeably lateral trochanteric hip dips, soft-tissue asymmetry, and post-traumatic surface hollows—do not always require extensive surgical body lifts. Depending on donor tissue reserves and patient preference, targeted body fillers or small-volume fat transfer offer focused smoothing.',
    introParagraphFr:
      'Les dépressions localisées comme les hip dips ou certaines asymétries sous-cutanées peuvent être corrigées de façon ciblée sans chirurgie lourde.',
    sections: [
      {
        heading: 'Understanding Lateral Hip Depressions & Surface Hollows',
        headingFr: 'Origine anatomique des hip dips et irrégularités',
        paragraphs: [
          'A lateral hip dip is largely an anatomical reflection of pelvic bone width, trochanteric architecture, and overlying fascia attachment rather than excess weight. Exercise builds muscle beneath the area but rarely fills the subcutaneous bridge between iliac crest and femur.',
          'Similarly, healed traumatic scars or localized contour deficits from prior procedures may create tethered dips where minimal volumetric restoration improves surface continuity.'
        ],
        paragraphsFr: [
          'Les hip dips traduisent avant tout la morphologie osseuse pelvienne et l’insertion des fascias plutôt qu’un défaut d’entraînement physique.',
          'Les irrégularités post-traumatiques ou séquellaires peuvent également bénéficier d’un comblement ciblé.'
        ]
      },
      {
        heading: 'Comparing Autologous Fat Transfer & Injectable Body Fillers',
        headingFr: 'Transfert graisseux autologue ou acide hyaluronique',
        paragraphs: [
          'Patients with harvestable subcutaneous fat often favor micro-cannula fat grafting because surviving adipocytes become permanent living tissue with no foreign material. Conversely, lean individuals without adequate donor fat may choose biodegradable body hyaluronic acid fillers performed in clinic with minimal downtime.',
          'Because injectable fillers gradually resorb over 18 to 24 months while surgical fat transfer involves minor liposuction recovery, clinical selection weighs longevity, volume needs, and anatomical feasibility. Patients planning injectable body volumizers are also advised regarding staged volume increments, avoiding dense direct compression for 48 hours, and periodic maintenance intervals.'
        ],
        paragraphsFr: [
          'Le lipofilling utilise votre propre graisse pour un résultat durable, tandis que l’acide hyaluronique corporel offre une solution résorbable sans prélèvement chez les patientes très minces.',
          'Le choix dépend des réserves graisseuses disponibles, du volume requis et des attentes en termes de durabilité.'
        ]
      },
      {
        heading: 'Anatomical Plane Precision & Clinical Assessment',
        headingFr: 'Précision anatomique du comblement',
        paragraphs: [
          'Guided by anatomical ultrasound expertise and published safety standards (GRAFT Score 2026), Dr. Stefanelli places body volumizers accurately within superficial subcutaneous planes to reduce vascular risk and preserve smooth tissue integration. Deeply tethered surgical or traumatic scars are checked beforehand to determine whether subcision release is necessary.'
        ],
        paragraphsFr: [
          'Guidé par sa maîtrise échographique et les standards de sécurité GRAFT Score (2026), le Dr Stefanelli veille à une intégration sous-cutanée homogène.'
        ]
      }
    ],
    closingParagraph:
      'A personal examination assesses soft-tissue compliance, pelvic framing, donor-fat adequacy, and whether permanent autologous fat transfer or resorbable hyaluronic acid body fillers fit your clinical profile and practical recovery schedule at FMC Medical Center in Dubai.',
    closingParagraphFr:
      'L’examen clinique détermine si le transfert graisseux ou les injections d’acide hyaluronique correspondent le mieux à votre morphologie.'
  },
  'female-intimate-surgery': {
    slug: 'female-intimate-surgery',
    metaDescription:
      'Discreet female intimate surgery and aesthetic care in Dubai by Dr. Matt Stefanelli, Secretary of ISGAPS: labiaplasty, hood reduction, and reconstruction.',
    metaDescriptionFr:
      'Chirurgie intime féminine à Dubaï avec le Dr Matt Stefanelli, Secrétaire de l’ISGAPS : nymphoplastie, rajeunissement et reconstruction.',
    introParagraph:
      'Female intimate plastic surgery addresses both physical discomfort and aesthetic concerns involving the vulvar and perineal region. Women frequently seek evaluation for chafing during exercise, discomfort in fitted garments, postpartum laxity, painful obstetric scarring, or congenital asymmetry.',
    introParagraphFr:
      'La chirurgie intime féminine répond à la fois à une gêne fonctionnelle quotidienne, aux séquelles d’accouchement et aux attentes esthétiques dans la plus stricte confidentialité.',
    sections: [
      {
        heading: 'Functional Comfort & Sensory Preservation',
        headingFr: 'Confort fonctionnel et préservation sensitive',
        paragraphs: [
          'Redundant labial tissue or asymmetric hypertrophy is not solely cosmetic; traction during cycling, running, or daily movement can cause chronic mechanical irritation. Surgical care must therefore protect neurovascular supply and preserve natural anatomical borders.',
          'Depending on tissue elasticity and patient concerns, procedures include labia minora contouring (wedge or tailored edge techniques), cautious clitoral hood refinement, volume restoration of the labia majora, or surgical scar revision after episiotomy tears.'
        ],
        paragraphsFr: [
          'L’hypertrophie des petites lèvres provoque souvent des irritations sportives ou vestimentaires, justifiant une approche chirurgicale respectueuse de l’innervation.',
          'Les interventions couvrent la nymphoplastie, le capuchon clitoridien, la restauration volumétrique et la révision des cicatrices obstétricales.'
        ]
      },
      {
        heading: 'ISGAPS Scientific Leadership & Discreet Care',
        headingFr: 'Expertise scientifique au sein de l’ISGAPS',
        paragraphs: [
          'Dr. Matt Stefanelli serves as Secretary of the International Society of Genital Aesthetic Plastic Surgery (ISGAPS), contributing internationally to anatomical education and clinical ethics in genital surgery. Consultations take place in absolute privacy at FMC Medical Center in Dubai.'
        ],
        paragraphsFr: [
          'Secrétaire de l’International Society of Genital Aesthetic Plastic Surgery (ISGAPS), le Dr Stefanelli allie rigueur anatomique et écoute confidentielle à Dubaï.'
        ]
      },
      {
        heading: 'Thoughtful Recovery & Medical Suitability',
        headingFr: 'Suites opératoires et sélection médicale',
        paragraphs: [
          'Non-surgical biostimulation and energy-based vulvar or vaginal care involve minimal downtime, whereas excisional intimate surgeries require several weeks of abstaining from friction, swimming, and strenuous exercise to allow delicate mucosal healing. Consultation reviews childbirth history, prior pelvic surgery, scarring tendencies, and realistic symptomatic relief.'
        ],
        paragraphsFr: [
          'Les soins médicaux non chirurgicaux n’entraînent pas d’éviction, tandis que les gestes chirurgicaux exigent quelques semaines de protection cicatricielle et un suivi attentif.'
        ]
      }
    ],
    closingParagraph:
      'Every consultation prioritizes unhurried medical dialogue, transparent review of recovery milestones and sensory safety, and respect for individual anatomy and personal privacy inside discreet Dubai clinical facilities.',
    closingParagraphFr:
      'Chaque consultation privilégie le dialogue médical transparent, la sécurité anatomique et la discrétion absolue.'
  },
  'male-intimate-surgery': {
    slug: 'male-intimate-surgery',
    metaDescription:
      'Confidential male intimate aesthetic consultations in Dubai with Dr. Matt Stefanelli, French & European Board-Certified Plastic Surgeon and ISGAPS Secretary.',
    metaDescriptionFr:
      'Chirurgie intime masculine à Dubaï en toute confidentialité avec le Dr Matt Stefanelli : scrotoplastie, frein et esthétique génitale.',
    introParagraph:
      'Male intimate aesthetic care covers confidential surgical and non-surgical consultations addressing structural concerns such as scrotal laxity, penoscrotal webbing, physical discomfort during sport, or selected aesthetic contour goals. Discretion and medically realistic counseling guide every evaluation.',
    introParagraphFr:
      'La prise en charge esthétique intime masculine propose une évaluation confidentielle du relâchement scrotal, des brides pénoscrotales et des protocoles de contour médicalement encadrés.',
    sections: [
      {
        heading: 'Common Functional & Contour Concerns',
        headingFr: 'Motifs fonctionnels et morphologiques fréquents',
        paragraphs: [
          'Age, genetics, or weight changes can cause excess scrotal skin descent or prominent penoscrotal webbing, creating friction during athletic activity or visually altering proportion. Targeted surgical procedures such as scrotoplasty or webbing release address redundant cutaneous folds carefully along natural anatomical raphe lines.',
          'Separately, selected patients inquire regarding non-surgical girth enhancement protocols, where candidate suitability, reversible material behavior, and complication profiles must be reviewed transparently against realistic medical boundaries.'
        ],
        paragraphsFr: [
          'Le relâchement scrotal ou une palmure pénoscrotale peuvent occasionner une gêne fonctionnelle lors du sport et être traités par des gestes chirurgicaux précis.',
          'Les demandes d’épaississement médical non chirurgical font l’objet d’une information rigoureuse sur les matériaux utilisés et leurs limites.'
        ]
      },
      {
        heading: 'Board-Certified Surgical & Genital Anatomy Background',
        headingFr: 'Expertise anatomique et éthique médicale',
        paragraphs: [
          'Certified by CFCPRE (France) and EBOPRAS (Europe), Dr. Matt Stefanelli also holds an executive role as Secretary of the International Society of Genital Aesthetic Plastic Surgery (ISGAPS). His anatomical teaching background emphasizes protection of sensitive spermatic, vascular, and neurosensory structures during any male genital intervention.'
        ],
        paragraphsFr: [
          'Certifié CFCPRE et FEBOPRAS, le Dr Stefanelli est Secrétaire de l’ISGAPS et accorde une attention primordiale à la préservation vasculaire et sensitive.'
        ]
      }
    ],
    closingParagraph:
      'Due to the sensitive nature of intimate aesthetics, detailed procedural protocols, material specifications, and expected downtime are reviewed strictly on an individual basis during confidential private consultation in Dubai.',
    closingParagraphFr:
      'En raison de la nature confidentielle de ces interventions, les modalités techniques précises sont exposées exclusivement lors de la consultation privée à Dubaï.'
  },
  'energy-based-treatments': {
    slug: 'energy-based-treatments',
    metaDescription:
      'Energy-based aesthetic care in Dubai with Dr. Matt Stefanelli: Virtue RF microneedling, medical lasers, HIFU ultrasound, and Teslaformer stimulation.',
    metaDescriptionFr:
      'Technologies énergétiques esthétiques à Dubaï avec le Dr Matt Stefanelli : lasers médicaux, Virtue RF, ultrasons HIFU et Teslaformer.',
    introParagraph:
      'Energy-based aesthetic devices deliver controlled thermal, acoustic, or electromagnetic energy beneath the skin surface to stimulate dermal collagen remodeling, address superficial dyschromia, tighten lax connective tissue, or reinforce regional muscular tone with minimal disruption to daily life.',
    introParagraphFr:
      'Les dispositifs à base d’énergie stimulent la production de collagène, homogénéisent le teint et renforcent le tonus musculaire avec une éviction sociale minimale.',
    sections: [
      {
        heading: 'Matching Energy Modality to Anatomical Depth',
        headingFr: 'Cibler précisément chaque couche tissulaire',
        paragraphs: [
          'Different aesthetic concerns reside at distinct histological depths. Medical lasers primarily target epidermal pigment, vascular redness, and superficial scar texture, whereas radiofrequency systems and Virtue RF robotic microneedling generate controlled dermal heating to tighten lax skin and refine pore architecture.',
          'Deeper still, focused ultrasound (HIFU) converges acoustic energy at the fibromuscular SMAS plane for subtle jawline and brow tightening, while functional magnetic stimulation (Teslaformer) triggers supramaximal contractions in core, pelvic floor, and gluteal muscle groups alongside physical conditioning.'
        ],
        paragraphsFr: [
          'Les lasers médicaux traitent les taches et la texture superficielle, tandis que la radiofréquence et le microneedling Virtue RF agissent dans le derme.',
          'Les ultrasons focalisés (HIFU) ciblent le plan SMAS plus profond, tandis que le Teslaformer sollicite directement les fibres musculaires.'
        ]
      },
      {
        heading: 'Setting Realistic Non-Surgical Expectations',
        headingFr: 'Des résultats progressifs sans chirurgie',
        paragraphs: [
          'Device-based collagen remodeling develops gradually across weeks as biological neocollagenesis matures, generally requiring a structured series of sessions rather than a single visit. While useful for mild to moderate skin laxity or post-surgical skin maintenance, energy devices do not replicate the structural lift of excisional surgery when significant tissue descent is present.'
        ],
        paragraphsFr: [
          'Le remodelage collagénique est progressif sur plusieurs semaines et nécessite généralement un protocole de plusieurs séances, sans remplacer un lifting chirurgical en cas d’excès cutané majeur.'
        ]
      },
      {
        heading: 'Physician-Guided Skin Type Safety',
        headingFr: 'Sécurité adaptée à chaque phototype',
        paragraphs: [
          'In sunny climates such as Dubai, careful calibration of laser wavelengths, RF depth, and post-treatment photoprotection is essential to protect melanin-rich skin types from rebound hyperpigmentation. Assessments are guided by Dr. Stefanelli’s anatomical and dermatological background.'
        ],
        paragraphsFr: [
          'Sous le climat ensoleillé de Dubaï, le paramétrage rigoureux selon le phototype protège la peau contre l’hyperpigmentation post-inflammatoire.'
        ]
      }
    ],
    closingParagraph:
      'Device availability at our partner clinical suites, multi-session pacing, phototype precautions under strong sunlight, and suitability versus surgical options are verified clearly during your initial skin and soft-tissue assessment.',
    closingParagraphFr:
      'La disponibilité des équipements et le protocole personnalisé sont confirmés lors du bilan cutané initial.'
  },
  'reconstructive-surgery': {
    slug: 'reconstructive-surgery',
    metaDescription:
      'Reconstructive plastic surgery in Dubai by Dr. Matt Stefanelli: MNT & PHAT flaps, skin cancer repair, breast reconstruction, and hand surgery.',
    metaDescriptionFr:
      'Chirurgie reconstructrice à Dubaï avec le Dr Matt Stefanelli : lambeaux MNT et PHAT, cancers cutanés, sein, main et réparation génitale.',
    introParagraph:
      'Reconstructive plastic surgery restores structural continuity, breathing, physical function, and natural visual form following cancer resection, congenital anomalies, burns, or complex soft-tissue trauma. Every aesthetic discipline begins with strong foundations in reconstructive microanatomy.',
    introParagraphFr:
      'La chirurgie reconstructrice restaure l’intégrité anatomique, la fonction et l’aspect naturel après cancer cutané, mastectomie, traumatisme ou séquelle cicatricielle.',
    sections: [
      {
        heading: 'Subunit Principles & Original Flap Innovations',
        headingFr: 'Reconstruction par sous-unités et lambeaux originaux',
        paragraphs: [
          'Facial defects on the nasal tip or external ear after Mohs or oncologic skin cancer removal present challenging reconstructive geometry because skin color, sebaceous texture, and underlying cartilaginous support are unforgiving. Poorly planned closures can pull the eyelid, collapse the nostril, or distort auricular contour.',
          'Dr. Matt Stefanelli first-authored two original single-stage facial reconstructive techniques published in Annals of Plastic Surgery: the midline-based nasolabial transposition (MNT) flap for nasal tip reconstruction (2015, PMID: 24025673) and the Postauricular Helix-based Adipodermal-pedicle Turnover (PHAT) flap for antihelix and scapha repair (2016, PMID: 25003418). Preserving local blood supply avoids multi-stage distant forehead pedicles in selected cases.'
        ],
        paragraphsFr: [
          'Les pertes de substance du nez ou de l’oreille exigent une restauration rigoureuse des sous-unités esthétiques et du soutien cartilagineux.',
          'Le Dr Stefanelli a décrit dans Annals of Plastic Surgery les lambeaux originaux MNT (2015) et PHAT (2016) en un seul temps opératoire.'
        ]
      },
      {
        heading: 'Breast, Hand & Functional Reconstruction',
        headingFr: 'Reconstruction mammaire, chirurgie de la main et génitale',
        paragraphs: [
          'Beyond facial oncology repair, reconstructive services encompass immediate or delayed post-mastectomy breast mound reconstruction, surgical repair of traumatic or obstetric perineal defects, and upper-extremity hand reconstruction—drawing upon Dr. Stefanelli’s early French surgical research on digital skin defects (Ann Chir Plast Esthet 2008) and fluoroscopic scaphoid fixation (Int J Med Robotics 2008).'
        ],
        paragraphsFr: [
          'Son expertise couvre également la reconstruction mammaire après cancer, la réparation périnéale fonctionnelle et la chirurgie reconstructrice de la main.'
        ]
      },
      {
        heading: 'Humanitarian Service Through WORLDPLAST',
        headingFr: 'Engagement humanitaire avec WORLDPLAST',
        paragraphs: [
          'Outside private Dubai hospital practice, Dr. Stefanelli serves as Co-founder and General Secretary of the WORLDPLAST Charity Foundation, organizing volunteer reconstructive teams for cleft, post-burn, and trauma patients across underserved regions.'
        ],
        paragraphsFr: [
          'Cofondateur et secrétaire général de WORLDPLAST, le Dr Stefanelli participe à des missions humanitaires de chirurgie réparatrice.'
        ]
      }
    ],
    closingParagraph:
      'Complex reconstructive cases are evaluated alongside referring dermatologists, oncologists, or orthopedic specialists with individualized staged planning.',
    closingParagraphFr:
      'Les dossiers reconstructeurs complexes sont planifiés en coordination étroite avec les équipes oncologiques ou spécialisées.'
  }
}
