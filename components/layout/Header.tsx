'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Phone,
  Globe,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Building2,
  Clock,
  Layers,
  Heart,
  Stethoscope,
  Scissors,
  Zap,
  Activity,
  CheckCircle2,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import dictionary from '@/data/dictionary.json'

interface HeaderProps {
  currentLocale?: 'en' | 'fr'
}

export const Header: React.FC<HeaderProps> = ({ currentLocale = 'en' }) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileTreatmentsOpen, setMobileTreatmentsOpen] = useState(false)
  const [treatmentsDropdown, setTreatmentsDropdown] = useState(false)
  const [lang, setLang] = useState<'en' | 'fr'>(currentLocale)
  const pathname = usePathname()

  const t = dictionary[lang] || dictionary.en

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close dropdown on pathname change
  useEffect(() => {
    setTreatmentsDropdown(false)
    setMobileMenuOpen(false)
  }, [pathname])

  const toggleLanguage = () => {
    const newLang = lang === 'en' ? 'fr' : 'en'
    setLang(newLang)
    if (typeof window !== 'undefined') {
      localStorage.setItem('preferredLocale', newLang)
    }
  }

  // Curated clinical disciplines covering all 10 departments with 100% verified URLs
  const clinicalDisciplines = [
    {
      id: 'face-surgery',
      name: lang === 'fr' ? 'Chirurgie du Visage' : 'Face Surgery',
      tagline: lang === 'fr' ? 'Restauration anatomique faciale et préservation ligamentaire' : 'Deep plane ligament preservation & natural facial rejuvenation',
      categoryHref: '/treatments/face-surgery',
      icon: Scissors,
      count: 7,
      badge: 'Flagship',
      procedures: [
        { name: 'Deep Plane & SMAS Facelift', href: '/treatments/face-surgery/facelift-dubai', badge: 'Signature' },
        { name: 'Neck Lift & Platysmaplasty', href: '/treatments/face-surgery/neck-lift-dubai' },
        { name: 'Eyelid Surgery / Blepharoplasty', href: '/treatments/face-surgery/blepharoplasty-dubai' },
        { name: 'Ear Surgery / Otoplasty', href: '/treatments/face-surgery/otoplasty-dubai' },
        { name: 'Chin Implants & Mentoplasty', href: '/treatments/face-surgery/chin-implants-dubai' },
        { name: 'Cheek Implants & Malar Augmentation', href: '/treatments/face-surgery/cheek-implants-dubai' },
        { name: 'Jawline Definition via Fat Transfer', href: '/treatments/face-surgery/jawline-fat-transfer-dubai' },
      ],
      highlight: {
        title: 'Deep Plane Anatomy & Sub-SMAS Repositioning',
        desc: 'Releasing retaining ligaments rather than pulling skin ensures natural animation without tension.',
      },
    },
    {
      id: 'breast-surgery',
      name: lang === 'fr' ? 'Chirurgie Mammaire' : 'Breast Surgery',
      tagline: lang === 'fr' ? 'Augmentation, remodelage, réduction et explantation en-bloc' : 'Subfascial & dual-plane augmentation, mastopexy, and en-bloc explant',
      categoryHref: '/treatments/breast-surgery',
      icon: Heart,
      count: 10,
      badge: 'Certified',
      procedures: [
        { name: 'Breast Augmentation with Implants', href: '/treatments/breast-surgery/breast-augmentation-implants-dubai' },
        { name: 'Breast Lift / Mastopexy', href: '/treatments/breast-surgery/breast-lift-mastopexy-dubai' },
        { name: 'Augmentation-Mastopexy (Dual Plane)', href: '/treatments/breast-surgery/augmentation-mastopexy-dubai' },
        { name: 'Breast Reduction (Mammoplasty)', href: '/treatments/breast-surgery/breast-reduction-dubai' },
        { name: 'Breast Reconstruction', href: '/treatments/breast-surgery/breast-reconstruction-dubai' },
        { name: 'Breast Implant Removal (Explant)', href: '/treatments/breast-surgery/breast-implant-removal-explant-dubai', badge: 'En-Bloc' },
        { name: 'Capsulectomy (En-Bloc & Total)', href: '/treatments/breast-surgery/capsulectomy-dubai' },
        { name: 'Explant with Breast Lift', href: '/treatments/breast-surgery/explant-with-breast-lift-dubai' },
        { name: 'Inverted Nipple Correction', href: '/treatments/breast-surgery/inverted-nipple-correction-dubai' },
        { name: 'Gynecomastia Surgery (Male)', href: '/treatments/breast-surgery/gynecomastia-surgery-dubai' },
      ],
      highlight: {
        title: 'En-Bloc Explantation & Anatomical Breast Restoration',
        desc: 'Specialized capsule removal and structural tissue redraping for both aesthetic and restorative needs.',
      },
    },
    {
      id: 'buttock-surgery',
      name: lang === 'fr' ? 'Chirurgie Fessière & Hanches' : 'Buttock & Hip Contouring',
      tagline: lang === 'fr' ? 'Protocole exclusif #FrenchButtReshaping et sécurité échographique' : 'Pioneering #FrenchButtReshaping, gluteal implants & hip contouring',
      categoryHref: '/treatments/buttock-surgery',
      icon: Layers,
      count: 10,
      badge: 'Pioneer',
      procedures: [
        { name: '#FrenchButtReshaping Protocol', href: '/treatments/buttock-surgery/french-butt-reshaping-dubai', badge: 'Global Pioneer' },
        { name: 'Brazilian Butt Lift (BBL Guided)', href: '/treatments/buttock-surgery/brazilian-butt-lift-bbl-dubai' },
        { name: 'Buttock Fat Transfer', href: '/treatments/buttock-surgery/buttock-fat-transfer-dubai' },
        { name: 'Intramuscular Buttock Implants', href: '/treatments/buttock-surgery/intramuscular-buttock-implants-dubai' },
        { name: 'Biconvex Buttock Implants', href: '/treatments/buttock-surgery/biconvex-buttock-implants-dubai' },
        { name: 'Buttock Lift (Gluteoplasty)', href: '/treatments/buttock-surgery/buttock-lift-dubai' },
        { name: 'Buttock Reduction', href: '/treatments/buttock-surgery/buttock-reduction-dubai' },
        { name: 'Hip-Dip Correction (Fat Transfer)', href: '/treatments/body-fillers-contouring/hip-dip-correction-fat-transfer-dubai' },
        { name: 'Hip-Dip Correction (Fillers)', href: '/treatments/body-fillers-contouring/hip-dip-correction-fillers-dubai' },
        { name: 'Body Fillers & Biostimulators', href: '/treatments/body-fillers-contouring/body-fillers-dubai' },
      ],
      highlight: {
        title: 'GRAFT Score & Ultrasound Gluteal Safety',
        desc: 'Dr. Stefanelli published the peer-reviewed GRAFT score and ultrasound-guided safety protocols for gluteal surgery.',
      },
    },
    {
      id: 'body-contouring',
      name: lang === 'fr' ? 'Remodelage Corporel' : 'Body Contouring',
      tagline: lang === 'fr' ? 'Liposculpture HD dynamique et chirurgie de la silhouette' : 'Total Definer Dynamic HD liposculpture, abdominoplasty & body lift',
      categoryHref: '/treatments/body-contouring',
      icon: ShieldCheck,
      count: 13,
      badge: 'Total Definer',
      procedures: [
        { name: 'High-Definition Liposculpture (HD)', href: '/treatments/body-contouring/high-definition-liposculpture-dubai', badge: 'HD Certified' },
        { name: 'Liposuction & VASER Contouring', href: '/treatments/body-contouring/liposuction-dubai' },
        { name: 'Tummy Tuck / Abdominoplasty', href: '/treatments/body-contouring/tummy-tuck-abdominoplasty-dubai' },
        { name: 'Mommy Makeover Protocol', href: '/treatments/body-contouring/mommy-makeover-dubai' },
        { name: 'Body Lift (Circumferential)', href: '/treatments/body-contouring/body-lift-dubai' },
        { name: 'Male Body Contouring', href: '/treatments/body-contouring/male-body-contouring-dubai' },
        { name: 'Female Athletic Body Contouring', href: '/treatments/body-contouring/female-body-contouring-dubai' },
        { name: 'Muscle-Definition Fat Grafting', href: '/treatments/body-contouring/muscle-definition-fat-grafting-dubai' },
        { name: 'Arm Lift (Brachioplasty)', href: '/treatments/body-contouring/arm-lift-brachioplasty-dubai' },
        { name: 'Thigh Lift (Cruroplasty)', href: '/treatments/body-contouring/thigh-lift-cruroplasty-dubai' },
        { name: 'Back Contouring', href: '/treatments/body-contouring/back-contouring-dubai' },
        { name: 'Arm Contouring & Definition', href: '/treatments/body-contouring/arm-contouring-dubai' },
        { name: 'Leg Contouring & Sculpting', href: '/treatments/body-contouring/leg-contouring-dubai' },
      ],
      highlight: {
        title: 'Anatomical Muscular Shadowing & VASER Ultrasound',
        desc: 'Enhancing athletic musculoskeletal anatomy while preserving smooth soft-tissue transitions.',
      },
    },
    {
      id: 'non-surgical-facial',
      name: lang === 'fr' ? 'Médecine Esthétique du Visage' : 'Non-Surgical Facial',
      tagline: lang === 'fr' ? 'Injections guidées par échographie et fils tenseurs Aptos' : 'Ultrasound-guided injectable precision, Aptos threads & biostimulation',
      categoryHref: '/treatments/non-surgical-facial',
      icon: Sparkles,
      count: 7,
      badge: 'iClass Anatomy',
      procedures: [
        { name: 'Dermal Fillers & Volumization', href: '/treatments/non-surgical-facial/dermal-fillers-dubai', badge: 'Ultrasound Guided' },
        { name: 'Botox & Neuromodulator Injections', href: '/treatments/non-surgical-facial/botox-dubai' },
        { name: 'PDO Threads & Tissue Suspension', href: '/treatments/non-surgical-facial/pdo-threads-dubai' },
        { name: 'Neckline Correction with Threads', href: '/treatments/non-surgical-facial/neckline-correction-pdo-threads-dubai' },
        { name: 'Lip Augmentation & Contour Refinement', href: '/treatments/non-surgical-facial/lip-augmentation-dubai' },
        { name: 'Skin Quality & Bio-Remodeling', href: '/treatments/non-surgical-facial/skin-quality-treatments-dubai' },
        { name: 'PRP Regenerative Platelet Therapy', href: '/treatments/non-surgical-facial/prp-treatments-dubai' },
      ],
      highlight: {
        title: 'Ultrasound-Guided Injectable Precision',
        desc: 'Visualizing facial vessels and depth in real-time to maximize vascular safety and natural aesthetics.',
      },
    },
    {
      id: 'intimate-surgery',
      name: lang === 'fr' ? 'Chirurgie Intime (Femme & Homme)' : 'Intimate Surgery (Female & Male)',
      tagline: lang === 'fr' ? 'Président ISGAPS, chirurgie fonctionnelle et réparatrice' : 'ISGAPS World President, functional repair & aesthetic rejuvenation',
      categoryHref: '/treatments/female-intimate-surgery',
      icon: Building2,
      count: 7,
      badge: 'ISGAPS President',
      procedures: [
        { name: 'Labiaplasty (ISGAPS Protocol)', href: '/treatments/female-intimate-surgery/labiaplasty-dubai', badge: 'ISGAPS Protocol' },
        { name: 'Labia Reduction & Refinement', href: '/treatments/female-intimate-surgery/labia-reduction-dubai' },
        { name: 'Clitoral Hood Reduction', href: '/treatments/female-intimate-surgery/clitoral-hood-reduction-dubai' },
        { name: 'Female Genital Aesthetic Medicine', href: '/treatments/female-intimate-surgery/female-genital-aesthetic-medicine-and-surgery-dubai' },
        { name: 'Genital Rejuvenation & Repair', href: '/treatments/female-intimate-surgery/genital-rejuvenation-dubai' },
        { name: 'Genital Functional Reconstruction', href: '/treatments/female-intimate-surgery/genital-reconstruction-dubai' },
        { name: 'Male Genital Aesthetic Procedures', href: '/treatments/male-intimate-surgery/male-genital-aesthetic-procedures-dubai' },
      ],
      highlight: {
        title: 'World Leadership in Genital Aesthetics (ISGAPS)',
        desc: 'Internationally recognized trainer and surgeon providing confidential, anatomically precise care.',
      },
    },
    {
      id: 'energy-based-treatments',
      name: lang === 'fr' ? 'Technologies Énergétiques & Peau' : 'Energy-Based & Skin',
      tagline: lang === 'fr' ? 'Virtue RF, lasers médicaux et stimulation musculaire' : 'Medical-grade Virtue RF, lasers, HIFU ultrasound & Teslaformer',
      categoryHref: '/treatments/energy-based-treatments',
      icon: Zap,
      count: 5,
      badge: 'Advanced Devices',
      procedures: [
        { name: 'Laser Treatments & Skin Resurfacing', href: '/treatments/energy-based-treatments/laser-treatments-dubai' },
        { name: 'Radiofrequency Treatments', href: '/treatments/energy-based-treatments/radiofrequency-treatments-dubai' },
        { name: 'Virtue RF Microneedling System', href: '/treatments/energy-based-treatments/virtue-rf-dubai', badge: 'Virtue RF' },
        { name: 'Ultrasound-Based Treatments (HIFU)', href: '/treatments/energy-based-treatments/ultrasound-based-treatments-dubai' },
        { name: 'Teslaformer Muscle Stimulation', href: '/treatments/energy-based-treatments/teslaformer-muscle-stimulation-dubai' },
      ],
      highlight: {
        title: 'Non-Invasive Dermal & Muscular Remodeling',
        desc: 'Synergistic combination of radiofrequency, focused ultrasound, and targeted magnetic muscle toning.',
      },
    },
    {
      id: 'reconstructive-surgery',
      name: lang === 'fr' ? 'Chirurgie Reconstructrice' : 'Reconstructive Surgery',
      tagline: lang === 'fr' ? 'Lambeaux MNT & PHAT, oncologie cutanée et traumatologie' : 'MNT & PHAT flap reconstruction, skin cancer repair & hand trauma',
      categoryHref: '/treatments/reconstructive-surgery',
      icon: Stethoscope,
      count: 7,
      badge: 'Academic Innovation',
      procedures: [
        { name: 'MNT Flap Reconstruction (Original Protocol)', href: '/treatments/reconstructive-surgery/mnt-flap-reconstruction-dubai', badge: 'Original Technique' },
        { name: 'PHAT Flap Reconstruction', href: '/treatments/reconstructive-surgery/phat-flap-reconstruction-dubai' },
        { name: 'Reconstructive Breast Surgery', href: '/treatments/reconstructive-surgery/reconstructive-breast-surgery-dubai' },
        { name: 'Skin Cancer Nose Reconstruction', href: '/treatments/reconstructive-surgery/skin-cancer-related-nose-reconstruction-dubai' },
        { name: 'Skin Cancer Ear Reconstruction', href: '/treatments/reconstructive-surgery/skin-cancer-related-ear-reconstruction-dubai' },
        { name: 'Hand Surgery & Trauma Repair', href: '/treatments/reconstructive-surgery/hand-surgery-reconstruction-dubai' },
        { name: 'Complex Genital Reconstruction', href: '/treatments/reconstructive-surgery/genital-reconstruction-reconstructive-dubai' },
      ],
      highlight: {
        title: 'Innovator of MNT & PHAT Reconstructive Flaps',
        desc: 'Author of original surgical flap protocols published in peer-reviewed plastic surgery journals worldwide.',
      },
    },
  ]

  // Concise, elegant nav labels that prevent wrapping or button overlap at 1024px-1440px
  const navLinks = [
    { href: '/', label: lang === 'fr' ? 'Accueil' : 'Home' },
    { href: '/about', label: lang === 'fr' ? 'À Propos' : 'About' },
    { href: '/treatments', label: lang === 'fr' ? 'Traitements' : 'Treatments', hasDropdown: true },
    { href: '/research-publications', label: lang === 'fr' ? 'Recherche' : 'Research' },
    { href: '/education', label: lang === 'fr' ? 'Enseignement' : 'Education' },
    { href: '/patient-stories', label: lang === 'fr' ? 'Témoignages' : 'Stories' },
    { href: '/contact', label: lang === 'fr' ? 'Contact' : 'Contact' },
  ]

  return (
    <>
      {/* Top Bar: Warm Ivory background with Deep Charcoal / Warm Grey text */}
      <div className="bg-[#F4F0E8] text-[#222522] text-xs border-b border-[#D9D0C3] hidden md:block select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex justify-between items-center">
          
          {/* Left: Licensing & Clinical Credentials */}
          <div className="flex items-center space-x-4">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm bg-[#EAE4DC] text-[#222522] text-[11px] font-medium border border-[#D9D0C3]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A58C6A] animate-pulse"></span>
              <span>FMC Medical Center, Dubai &bull; Clinical Consultations</span>
            </span>

            <span className="text-[#77766F] text-[11px] hidden xl:inline">
              CFCPRE (France) &bull; FEBOPRAS (Europe) &bull; CDOM 75 &bull; DHA Licensed
            </span>
          </div>

          {/* Right: Phone, WhatsApp, and Language */}
          <div className="flex items-center space-x-5 text-[11px]">
            <a
              href="tel:+971522100080"
              className="flex items-center gap-1.5 text-[#222522] hover:text-[#A58C6A] transition-colors font-mono font-medium"
            >
              <Phone size={12} className="text-[#A58C6A]" />
              <span>+971 52 210 0080</span>
            </a>

            <a
              href={buildWhatsAppUrl({ language: lang })}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#A58C6A] hover:text-[#222522] font-medium transition-colors"
            >
              <WhatsAppIcon size={14} color="#A58C6A" />
              <span>WhatsApp Concierge</span>
            </a>

            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 text-[#77766F] hover:text-[#222522] transition-colors uppercase font-mono font-bold pl-3 border-l border-[#D9D0C3]"
              title="Switch language"
            >
              <Globe size={12} />
              <span>{lang === 'en' ? 'FR' : 'EN'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar: Pure White background with Deep Charcoal text */}
      <header
        className={`sticky top-0 z-50 bg-white transition-all duration-300 border-b border-[#D9D0C3] ${
          isScrolled ? 'shadow-subtle py-2 sm:py-3 bg-white/95 backdrop-blur-md' : 'py-3 sm:py-4.5 bg-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
            
            {/* Logo/Brand Area */}
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3.5 group py-0.5 max-w-[220px] sm:max-w-none shrink min-w-0">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-sm bg-[#222522] text-[#F4F0E8] flex items-center justify-center shrink-0 group-hover:bg-[#A58C6A] transition-colors shadow-subtle border border-[#222522]">
                <span className="font-serif font-semibold text-xs sm:text-base tracking-widest">MS</span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-base sm:text-xl xl:text-2xl font-serif font-medium text-[#222522] tracking-normal group-hover:text-[#A58C6A] transition-colors leading-tight truncate">
                  Dr. Matt Stefanelli
                </span>
                <span className="text-[9px] sm:text-[10px] tracking-[0.2em] uppercase font-medium text-[#77766F] hidden sm:block truncate">
                  Plastic Surgeon &bull; Anatomist &bull; Dubai
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-3.5 xl:space-x-5 2xl:space-x-7 text-xs xl:text-[13px] font-medium text-[#222522] tracking-wider uppercase whitespace-nowrap">
              {navLinks.map((item) => {
                const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))

                if (item.hasDropdown) {
                  return (
                    <div
                      key={item.href}
                      className="relative"
                      onMouseEnter={() => setTreatmentsDropdown(true)}
                      onMouseLeave={() => setTreatmentsDropdown(false)}
                    >
                      <Link
                        href={item.href}
                        className={`flex items-center gap-1 py-2 transition-colors hover:text-[#A58C6A] ${
                          isActive ? 'text-[#A58C6A] font-semibold' : 'text-[#222522]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          size={13}
                          className={`transition-transform duration-200 ${
                            treatmentsDropdown ? 'rotate-180 text-[#A58C6A]' : 'text-[#77766F]'
                          }`}
                        />
                      </Link>

                      {/* Bespoke Editorial Multi-Column Mega-Menu */}
                      {treatmentsDropdown && (
                        <div className="absolute top-full -left-52 lg:-left-64 xl:-left-80 w-[1160px] xl:w-[1240px] max-w-[96vw] bg-white border border-[#D9D0C3] rounded-sm shadow-card mt-1 z-50 overflow-hidden flex flex-col animate-in fade-in slide-in-from-top-1 duration-150">
                          
                          {/* 5-Column Editorial Procedure Directory */}
                          <div className="p-6 xl:p-8 grid grid-cols-5 gap-6 xl:gap-8">
                            
                            {/* Column 1: Face & Neck */}
                            <div className="space-y-3 pr-4 border-r border-[#D9D0C3]/60">
                              <Link
                                href="/treatments/face-surgery"
                                onClick={() => setTreatmentsDropdown(false)}
                                className="group/col pb-2.5 border-b border-[#D9D0C3] flex items-center justify-between"
                              >
                                <div className="space-y-0.5">
                                  <span className="text-[10px] font-mono tracking-wider uppercase text-[#A58C6A] block font-semibold">
                                    Specialty 01
                                  </span>
                                  <h4 className="font-serif font-medium text-base text-[#222522] group-hover/col:text-[#A58C6A] transition-colors flex items-center gap-1">
                                    <span>Face &amp; Neck</span>
                                    <ArrowRight size={11} className="opacity-0 group-hover/col:opacity-100 transform group-hover/col:translate-x-0.5 transition-all text-[#A58C6A]" />
                                  </h4>
                                </div>
                              </Link>
                              <ul className="space-y-1.5 pt-1">
                                {[
                                  { name: 'Deep Plane & SMAS Facelift', href: '/treatments/face-surgery/facelift-dubai' },
                                  { name: 'Neck Lift & Platysmaplasty', href: '/treatments/face-surgery/neck-lift-dubai' },
                                  { name: 'Blepharoplasty (Eyelids)', href: '/treatments/face-surgery/blepharoplasty-dubai' },
                                  { name: 'Ear Surgery (Otoplasty)', href: '/treatments/face-surgery/otoplasty-dubai' },
                                  { name: 'Chin Augmentation / Implants', href: '/treatments/face-surgery/chin-implants-dubai' },
                                  { name: 'Cheek Implants & Contouring', href: '/treatments/face-surgery/cheek-implants-dubai' },
                                  { name: 'Jawline Definition via Fat', href: '/treatments/face-surgery/jawline-fat-transfer-dubai' },
                                ].map((proc, pIdx) => (
                                  <li key={pIdx}>
                                    <Link
                                      href={proc.href}
                                      onClick={() => setTreatmentsDropdown(false)}
                                      className="text-xs text-[#222522] hover:text-[#A58C6A] py-1 transition-colors leading-snug group/link block font-light"
                                    >
                                      <span className="group-hover/link:underline">{proc.name}</span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                              <div className="pt-2">
                                <Link
                                  href="/treatments/face-surgery"
                                  onClick={() => setTreatmentsDropdown(false)}
                                  className="text-[11px] font-mono font-medium text-[#A58C6A] hover:text-[#222522] flex items-center gap-1 transition-colors"
                                >
                                  <span>All 7 Face Procedures &rarr;</span>
                                </Link>
                              </div>
                            </div>

                            {/* Column 2: Body Contouring */}
                            <div className="space-y-3 pr-4 border-r border-[#D9D0C3]/60">
                              <Link
                                href="/treatments/body-contouring"
                                onClick={() => setTreatmentsDropdown(false)}
                                className="group/col pb-2.5 border-b border-[#D9D0C3] flex items-center justify-between"
                              >
                                <div className="space-y-0.5">
                                  <span className="text-[10px] font-mono tracking-wider uppercase text-[#A58C6A] block font-semibold">
                                    Specialty 02
                                  </span>
                                  <h4 className="font-serif font-medium text-base text-[#222522] group-hover/col:text-[#A58C6A] transition-colors flex items-center gap-1">
                                    <span>Body &amp; Lipo HD</span>
                                    <ArrowRight size={11} className="opacity-0 group-hover/col:opacity-100 transform group-hover/col:translate-x-0.5 transition-all text-[#A58C6A]" />
                                  </h4>
                                </div>
                              </Link>
                              <ul className="space-y-1.5 pt-1">
                                {[
                                  { name: 'High-Definition (HD) Lipo', href: '/treatments/body-contouring/high-definition-liposculpture-dubai' },
                                  { name: 'VASER Ultrasound Lipo', href: '/treatments/body-contouring/liposuction-dubai' },
                                  { name: 'Tummy Tuck (Abdominoplasty)', href: '/treatments/body-contouring/tummy-tuck-abdominoplasty-dubai' },
                                  { name: 'Mommy Makeover Protocol', href: '/treatments/body-contouring/mommy-makeover-dubai' },
                                  { name: 'Arm Lift (Brachioplasty)', href: '/treatments/body-contouring/arm-lift-brachioplasty-dubai' },
                                  { name: 'Thigh Lift (Cruroplasty)', href: '/treatments/body-contouring/thigh-lift-cruroplasty-dubai' },
                                  { name: 'Circumferential Body Lift', href: '/treatments/body-contouring/body-lift-dubai' },
                                ].map((proc, pIdx) => (
                                  <li key={pIdx}>
                                    <Link
                                      href={proc.href}
                                      onClick={() => setTreatmentsDropdown(false)}
                                      className="text-xs text-[#222522] hover:text-[#A58C6A] py-1 transition-colors leading-snug group/link block font-light"
                                    >
                                      <span className="group-hover/link:underline">{proc.name}</span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                              <div className="pt-2">
                                <Link
                                  href="/treatments/body-contouring"
                                  onClick={() => setTreatmentsDropdown(false)}
                                  className="text-[11px] font-mono font-medium text-[#A58C6A] hover:text-[#222522] flex items-center gap-1 transition-colors"
                                >
                                  <span>All 13 Body Procedures &rarr;</span>
                                </Link>
                              </div>
                            </div>

                            {/* Column 3: Buttock Reshaping */}
                            <div className="space-y-3 pr-4 border-r border-[#D9D0C3]/60">
                              <Link
                                href="/treatments/buttock-surgery"
                                onClick={() => setTreatmentsDropdown(false)}
                                className="group/col pb-2.5 border-b border-[#D9D0C3] flex items-center justify-between"
                              >
                                <div className="space-y-0.5">
                                  <span className="text-[10px] font-mono tracking-wider uppercase text-[#A58C6A] block font-semibold">
                                    Specialty 03
                                  </span>
                                  <h4 className="font-serif font-medium text-base text-[#222522] group-hover/col:text-[#A58C6A] transition-colors flex items-center gap-1">
                                    <span>Buttock &amp; Hips</span>
                                    <ArrowRight size={11} className="opacity-0 group-hover/col:opacity-100 transform group-hover/col:translate-x-0.5 transition-all text-[#A58C6A]" />
                                  </h4>
                                </div>
                              </Link>
                              <ul className="space-y-1.5 pt-1">
                                {[
                                  { name: '#FrenchButtReshaping Protocol', href: '/treatments/buttock-surgery/french-butt-reshaping-dubai' },
                                  { name: 'Brazilian Butt Lift (BBL)', href: '/treatments/buttock-surgery/brazilian-butt-lift-bbl-dubai' },
                                  { name: 'Buttock Fat Transfer', href: '/treatments/buttock-surgery/buttock-fat-transfer-dubai' },
                                  { name: 'Intramuscular Implants', href: '/treatments/buttock-surgery/intramuscular-buttock-implants-dubai' },
                                  { name: 'Biconvex Buttock Implants', href: '/treatments/buttock-surgery/biconvex-buttock-implants-dubai' },
                                  { name: 'Buttock Lift (Gluteoplasty)', href: '/treatments/buttock-surgery/buttock-lift-dubai' },
                                  { name: 'Hip-Dip Correction via Fat', href: '/treatments/body-fillers-contouring/hip-dip-correction-fat-transfer-dubai' },
                                ].map((proc, pIdx) => (
                                  <li key={pIdx}>
                                    <Link
                                      href={proc.href}
                                      onClick={() => setTreatmentsDropdown(false)}
                                      className="text-xs text-[#222522] hover:text-[#A58C6A] py-1 transition-colors leading-snug group/link block font-light"
                                    >
                                      <span className="group-hover/link:underline">{proc.name}</span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                              <div className="pt-2">
                                <Link
                                  href="/treatments/buttock-surgery"
                                  onClick={() => setTreatmentsDropdown(false)}
                                  className="text-[11px] font-mono font-medium text-[#A58C6A] hover:text-[#222522] flex items-center gap-1 transition-colors"
                                >
                                  <span>All 10 Buttock Procedures &rarr;</span>
                                </Link>
                              </div>
                            </div>

                            {/* Column 4: Breast Surgery */}
                            <div className="space-y-3 pr-4 border-r border-[#D9D0C3]/60">
                              <Link
                                href="/treatments/breast-surgery"
                                onClick={() => setTreatmentsDropdown(false)}
                                className="group/col pb-2.5 border-b border-[#D9D0C3] flex items-center justify-between"
                              >
                                <div className="space-y-0.5">
                                  <span className="text-[10px] font-mono tracking-wider uppercase text-[#A58C6A] block font-semibold">
                                    Specialty 04
                                  </span>
                                  <h4 className="font-serif font-medium text-base text-[#222522] group-hover/col:text-[#A58C6A] transition-colors flex items-center gap-1">
                                    <span>Breast Surgery</span>
                                    <ArrowRight size={11} className="opacity-0 group-hover/col:opacity-100 transform group-hover/col:translate-x-0.5 transition-all text-[#A58C6A]" />
                                  </h4>
                                </div>
                              </Link>
                              <ul className="space-y-1.5 pt-1">
                                {[
                                  { name: 'Breast Augmentation (Implants)', href: '/treatments/breast-surgery/breast-augmentation-implants-dubai' },
                                  { name: 'Breast Lift / Mastopexy', href: '/treatments/breast-surgery/breast-lift-mastopexy-dubai' },
                                  { name: 'Augmentation-Mastopexy', href: '/treatments/breast-surgery/augmentation-mastopexy-dubai' },
                                  { name: 'Breast Reduction (Mammoplasty)', href: '/treatments/breast-surgery/breast-reduction-dubai' },
                                  { name: 'Gynecomastia (Male Chest)', href: '/treatments/breast-surgery/gynecomastia-surgery-dubai' },
                                  { name: 'Breast Implant Removal (Explant)', href: '/treatments/breast-surgery/breast-implant-removal-explant-dubai' },
                                  { name: 'Explant with Breast Lift', href: '/treatments/breast-surgery/explant-with-breast-lift-dubai' },
                                ].map((proc, pIdx) => (
                                  <li key={pIdx}>
                                    <Link
                                      href={proc.href}
                                      onClick={() => setTreatmentsDropdown(false)}
                                      className="text-xs text-[#222522] hover:text-[#A58C6A] py-1 transition-colors leading-snug group/link block font-light"
                                    >
                                      <span className="group-hover/link:underline">{proc.name}</span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                              <div className="pt-2">
                                <Link
                                  href="/treatments/breast-surgery"
                                  onClick={() => setTreatmentsDropdown(false)}
                                  className="text-[11px] font-mono font-medium text-[#A58C6A] hover:text-[#222522] flex items-center gap-1 transition-colors"
                                >
                                  <span>All 10 Breast Procedures &rarr;</span>
                                </Link>
                              </div>
                            </div>

                            {/* Column 5: Non-Surgical & Intimate */}
                            <div className="space-y-3">
                              <Link
                                href="/treatments/non-surgical-facial"
                                onClick={() => setTreatmentsDropdown(false)}
                                className="group/col pb-2.5 border-b border-[#D9D0C3] flex items-center justify-between"
                              >
                                <div className="space-y-0.5">
                                  <span className="text-[10px] font-mono tracking-wider uppercase text-[#A58C6A] block font-semibold">
                                    Specialty 05
                                  </span>
                                  <h4 className="font-serif font-medium text-base text-[#222522] group-hover/col:text-[#A58C6A] transition-colors flex items-center gap-1">
                                    <span>Aesthetics &amp; Intimate</span>
                                    <ArrowRight size={11} className="opacity-0 group-hover/col:opacity-100 transform group-hover/col:translate-x-0.5 transition-all text-[#A58C6A]" />
                                  </h4>
                                </div>
                              </Link>
                              <ul className="space-y-1.5 pt-1">
                                {[
                                  { name: 'Dermal Fillers (Ultrasound Guided)', href: '/treatments/non-surgical-facial/dermal-fillers-dubai' },
                                  { name: 'Botox & Neuromodulators', href: '/treatments/non-surgical-facial/botox-dubai' },
                                  { name: 'PDO Threads & Suspension', href: '/treatments/non-surgical-facial/pdo-threads-dubai' },
                                  { name: 'French Lip Augmentation', href: '/treatments/non-surgical-facial/lip-augmentation-dubai' },
                                  { name: 'Labiaplasty (ISGAPS Protocol)', href: '/treatments/female-intimate-surgery/labiaplasty-dubai' },
                                  { name: 'Male Genital Aesthetics', href: '/treatments/male-intimate-surgery/male-genital-aesthetic-procedures-dubai' },
                                  { name: 'MNT Flap Reconstruction', href: '/treatments/reconstructive-surgery/mnt-flap-reconstruction-dubai' },
                                ].map((proc, pIdx) => (
                                  <li key={pIdx}>
                                    <Link
                                      href={proc.href}
                                      onClick={() => setTreatmentsDropdown(false)}
                                      className="text-xs text-[#222522] hover:text-[#A58C6A] py-1 transition-colors leading-snug group/link block font-light"
                                    >
                                      <span className="group-hover/link:underline">{proc.name}</span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                              <div className="pt-2">
                                <Link
                                  href="/treatments"
                                  onClick={() => setTreatmentsDropdown(false)}
                                  className="text-[11px] font-mono font-medium text-[#A58C6A] hover:text-[#222522] flex items-center gap-1 transition-colors"
                                >
                                  <span>View Complete Catalogue &rarr;</span>
                                </Link>
                              </div>
                            </div>

                          </div>

                          {/* Mega-menu Bottom Full-width Bar */}
                          <div className="px-6 py-3 bg-[#FAF8F5] border-t border-[#D9D0C3] flex items-center justify-between text-[11px] text-[#77766F]">
                            <span className="flex items-center gap-1.5">
                              <ShieldCheck size={14} className="text-[#A58C6A]" />
                              <span>Dr. Matt Stefanelli, MD, MBA, FEBOPRAS &bull; French &amp; European Board Certified &bull; FMC Medical Center, Dubai</span>
                            </span>
                            <div className="flex items-center space-x-4">
                              <Link
                                href="/treatments"
                                onClick={() => setTreatmentsDropdown(false)}
                                className="text-[#222522] hover:text-[#A58C6A] font-semibold flex items-center gap-1 uppercase tracking-wider font-mono transition-colors"
                              >
                                <span>Complete 48-Procedure Directory</span>
                                <ArrowRight size={12} />
                              </Link>
                            </div>
                          </div>

                        </div>
                      )}
                    </div>
                  )
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`py-2 transition-colors relative hover:text-[#A58C6A] ${
                      isActive ? 'text-[#A58C6A] font-semibold' : 'text-[#222522]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#A58C6A] rounded-full" />
                    )}
                  </Link>
                )
              })}
            </nav>

            {/* Right Action: Mobile Quick Book + Desktop Button + Hamburger Menu */}
            <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
              {/* Mobile Quick Book Button */}
              <Link
                href="/book-consultation"
                className="sm:hidden px-2.5 py-1 rounded-sm bg-[#222522] hover:bg-[#A58C6A] text-[#F4F0E8] text-[10px] font-medium tracking-wider uppercase inline-flex items-center gap-1 transition-colors shrink-0 shadow-subtle min-h-[30px]"
              >
                <span>Book</span>
                <ArrowRight size={10} />
              </Link>

              <Button
                href="/book-consultation"
                variant="primary"
                size="sm"
                className="hidden sm:inline-flex whitespace-nowrap shrink-0"
              >
                <span>{t.nav.book}</span>
                <ArrowRight size={13} />
              </Button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-1.5 sm:p-2 rounded-sm text-[#222522] hover:text-[#A58C6A] border border-[#D9D0C3] focus:outline-none shrink-0 min-h-[34px] min-w-[34px] flex items-center justify-center bg-white"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Slide-down Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#F4F0E8] border-b border-[#D9D0C3] px-4 pt-4 pb-8 space-y-4 max-h-[82vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#D9D0C3] pb-3">
              <span className="text-[11px] text-[#77766F] font-semibold uppercase tracking-wider">
                Clinical Navigation
              </span>
              <button
                onClick={toggleLanguage}
                className="text-xs text-[#222522] border border-[#D9D0C3] px-2.5 py-1 rounded-sm font-mono font-medium bg-white"
              >
                Switch to {lang === 'en' ? 'Français' : 'English'}
              </button>
            </div>

            <nav className="flex flex-col space-y-2">
              {navLinks.map((item) => (
                <div key={item.href} className="space-y-1">
                  {item.hasDropdown ? (
                    <div>
                      <div className="flex items-center justify-between py-1.5">
                        <Link
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`text-sm font-medium tracking-wider uppercase transition-colors ${
                            pathname.startsWith(item.href) ? 'text-[#A58C6A] font-semibold' : 'text-[#222522]'
                          }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          onClick={() => setMobileTreatmentsOpen(!mobileTreatmentsOpen)}
                          className="p-1 rounded-sm text-[#77766F] hover:text-[#222522]"
                          aria-label="Toggle treatments list"
                        >
                          <ChevronDown
                            size={16}
                            className={`transition-transform duration-200 ${
                              mobileTreatmentsOpen ? 'rotate-180 text-[#A58C6A]' : ''
                            }`}
                          />
                        </button>
                      </div>

                      {/* On Mobile: Interactive Accordion of Disciplines */}
                      {mobileTreatmentsOpen && (
                        <div className="pl-2 py-2 space-y-2 border-l-2 border-[#A58C6A]/40 my-1 animate-in fade-in duration-150">
                          <Link
                            href="/treatments"
                            onClick={() => setMobileMenuOpen(false)}
                            className="text-xs font-semibold text-[#A58C6A] block py-1.5 bg-white px-2.5 rounded-sm border border-[#D9D0C3]"
                          >
                            Browse All Procedures &rarr;
                          </Link>
                          
                          <div className="grid grid-cols-1 gap-2.5 pt-1">
                            {clinicalDisciplines.map((group) => {
                              const GroupIcon = group.icon
                              return (
                                <div key={group.id} className="bg-white rounded-sm border border-[#D9D0C3] overflow-hidden">
                                  <Link
                                    href={group.categoryHref}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="text-xs text-[#222522] hover:text-[#A58C6A] flex items-center justify-between p-2.5 bg-[#FAF8F5] border-b border-[#D9D0C3] font-medium"
                                  >
                                    <span className="flex items-center gap-2">
                                      <GroupIcon size={13} className="text-[#A58C6A]" />
                                      <span className="font-semibold">{group.name}</span>
                                    </span>
                                    <span className="text-[10px] font-mono text-[#A58C6A] uppercase font-semibold">
                                      Department ({group.count}) &rarr;
                                    </span>
                                  </Link>
                                  <div className="p-2 space-y-0.5">
                                    {group.procedures.slice(0, 3).map((proc, pIdx) => (
                                      <Link
                                        key={pIdx}
                                        href={proc.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="text-xs text-[#222522] hover:text-[#A58C6A] py-1.5 px-2 rounded-sm hover:bg-[#F4F0E8] flex items-center justify-between transition-colors"
                                      >
                                        <span className="truncate pr-1">{proc.name}</span>
                                        <ArrowRight size={11} className="text-[#A58C6A] shrink-0" />
                                      </Link>
                                    ))}
                                  </div>
                                </div>
                              )
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`text-sm font-medium tracking-wider uppercase py-1.5 transition-colors block ${
                        pathname === item.href ? 'text-[#A58C6A] font-semibold' : 'text-[#222522] hover:text-[#A58C6A]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            <div className="pt-4 border-t border-[#D9D0C3] space-y-2.5">
              <Button
                href="/book-consultation"
                variant="primary"
                size="md"
                className="w-full justify-center min-h-[44px]"
              >
                <span>{t.nav.book}</span>
                <ArrowRight size={14} />
              </Button>

              <Button
                href={buildWhatsAppUrl()}
                variant="secondary"
                size="md"
                className="w-full justify-center min-h-[44px]"
                external
              >
                <WhatsAppIcon size={16} color="#A58C6A" />
                <span>WhatsApp Concierge (+971 52 210 0080)</span>
              </Button>

              <a
                href="tel:+971522100080"
                className="w-full inline-flex items-center justify-center gap-2 p-2.5 rounded-sm border border-[#D9D0C3] text-xs font-semibold text-[#222522] hover:bg-white transition-colors min-h-[44px]"
              >
                <Phone size={13} className="text-[#A58C6A]" />
                <span>Direct Line: +971 52 210 0080</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  )
}
