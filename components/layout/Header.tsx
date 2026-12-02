'use client'

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Menu,
  X,
  ChevronDown,
  Phone,
  Globe,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Building2,
  Layers,
  Heart,
  Stethoscope,
  Scissors,
  Zap,
  Droplets,
  UserCheck,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { useLanguage } from '@/components/providers/LanguageProvider'
import dictionary from '@/data/dictionary.json'

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileTreatmentsOpen, setMobileTreatmentsOpen] = useState(false)
  const [treatmentsDropdown, setTreatmentsDropdown] = useState(false)
  const dropdownWrapperRef = useRef<HTMLDivElement>(null)
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pathname = usePathname()
  const { lang, toggleLang } = useLanguage()

  const t = dictionary[lang] || dictionary.en

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setTreatmentsDropdown(false)
    setMobileMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setTreatmentsDropdown(false)
        setMobileMenuOpen(false)
      }
    }
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownWrapperRef.current &&
        !dropdownWrapperRef.current.contains(e.target as Node)
      ) {
        setTreatmentsDropdown(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const openDropdown = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
    setTreatmentsDropdown(true)
  }

  const scheduleCloseDropdown = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setTreatmentsDropdown(false)
    }, 120)
  }

  // All 10 treatment categories displayed clearly across a clean 2-row, 5-column scrollable mega-menu
  const allCategoryMenus = [
    {
      id: 'face-surgery',
      num: '01',
      name: lang === 'fr' ? 'Chirurgie du Visage' : 'Face Surgery',
      href: '/treatments/face-surgery',
      icon: Scissors,
      count: 7,
      procedures: [
        { name: lang === 'fr' ? 'Lifting Facial Profond' : 'Deep Plane & SMAS Facelift', href: '/treatments/face-surgery/facelift-dubai' },
        { name: lang === 'fr' ? 'Lifting du Cou' : 'Neck Lift & Platysmaplasty', href: '/treatments/face-surgery/neck-lift-dubai' },
        { name: lang === 'fr' ? 'Blépharoplastie' : 'Blepharoplasty (Eyelids)', href: '/treatments/face-surgery/blepharoplasty-dubai' },
        { name: lang === 'fr' ? 'Otoplastie' : 'Ear Surgery / Otoplasty', href: '/treatments/face-surgery/otoplasty-dubai' },
        { name: lang === 'fr' ? 'Implants Menton & Joues' : 'Chin & Cheek Implants', href: '/treatments/face-surgery/chin-implants-dubai' },
        { name: lang === 'fr' ? 'Mâchoire (Lipofilling)' : 'Jawline Fat Transfer', href: '/treatments/face-surgery/jawline-fat-transfer-dubai' },
      ],
    },
    {
      id: 'non-surgical-facial',
      num: '02',
      name: lang === 'fr' ? 'Visage Non Chirurgical' : 'Non-Surgical Face',
      href: '/treatments/non-surgical-facial',
      icon: Sparkles,
      count: 7,
      procedures: [
        { name: lang === 'fr' ? 'Acide Hyaluronique' : 'Dermal Fillers & Volume', href: '/treatments/non-surgical-facial/dermal-fillers-dubai' },
        { name: lang === 'fr' ? 'Toxine Botulique' : 'Botox / Botulinum Toxin', href: '/treatments/non-surgical-facial/botox-dubai' },
        { name: lang === 'fr' ? 'Fils Tenseurs PDO' : 'PDO Threads Suspension', href: '/treatments/non-surgical-facial/pdo-threads-dubai' },
        { name: lang === 'fr' ? 'Correction Lignes du Cou' : 'Neckline PDO Threads', href: '/treatments/non-surgical-facial/neckline-correction-pdo-threads-dubai' },
        { name: lang === 'fr' ? 'Traitements PRP & Peau' : 'PRP & Skin Bio-Remodeling', href: '/treatments/non-surgical-facial/prp-treatments-dubai' },
        { name: lang === 'fr' ? 'Sublimation des Lèvres' : 'Lip Augmentation', href: '/treatments/non-surgical-facial/lip-augmentation-dubai' },
      ],
    },
    {
      id: 'breast-surgery',
      num: '03',
      name: lang === 'fr' ? 'Chirurgie Mammaire' : 'Breast Surgery',
      href: '/treatments/breast-surgery',
      icon: Heart,
      count: 10,
      procedures: [
        { name: lang === 'fr' ? 'Augmentation (Implants)' : 'Breast Augmentation', href: '/treatments/breast-surgery/breast-augmentation-implants-dubai' },
        { name: lang === 'fr' ? 'Lifting / Mastopexie' : 'Breast Lift / Mastopexy', href: '/treatments/breast-surgery/breast-lift-mastopexy-dubai' },
        { name: lang === 'fr' ? 'Augmentation + Lifting' : 'Augmentation-Mastopexy', href: '/treatments/breast-surgery/augmentation-mastopexy-dubai' },
        { name: lang === 'fr' ? 'Réduction Mammaire' : 'Breast Reduction', href: '/treatments/breast-surgery/breast-reduction-dubai' },
        { name: lang === 'fr' ? 'Explantation & Capsulectomie' : 'Explant & Capsulectomy', href: '/treatments/breast-surgery/breast-implant-removal-explant-dubai' },
        { name: lang === 'fr' ? 'Gynécomastie' : 'Gynecomastia Surgery', href: '/treatments/breast-surgery/gynecomastia-surgery-dubai' },
      ],
    },
    {
      id: 'buttock-surgery',
      num: '04',
      name: lang === 'fr' ? 'Chirurgie Fessière' : 'Buttock Surgery',
      href: '/treatments/buttock-surgery',
      icon: Layers,
      count: 7,
      procedures: [
        { name: 'French Butt Reshaping', href: '/treatments/buttock-surgery/french-butt-reshaping-dubai' },
        { name: 'Brazilian Butt Lift / BBL', href: '/treatments/buttock-surgery/brazilian-butt-lift-bbl-dubai' },
        { name: lang === 'fr' ? 'Lipofilling Fessier' : 'Buttock Fat Transfer', href: '/treatments/buttock-surgery/buttock-fat-transfer-dubai' },
        { name: lang === 'fr' ? 'Implants Intramusculaires' : 'Intramuscular Implants', href: '/treatments/buttock-surgery/intramuscular-buttock-implants-dubai' },
        { name: lang === 'fr' ? 'Implants Biconvexes' : 'Biconvex Buttock Implants', href: '/treatments/buttock-surgery/biconvex-buttock-implants-dubai' },
        { name: lang === 'fr' ? 'Lifting & Réduction' : 'Buttock Lift & Reduction', href: '/treatments/buttock-surgery/buttock-lift-dubai' },
      ],
    },
    {
      id: 'body-contouring',
      num: '05',
      name: lang === 'fr' ? 'Remodelage Corporel' : 'Body Contouring',
      href: '/treatments/body-contouring',
      icon: ShieldCheck,
      count: 13,
      procedures: [
        { name: lang === 'fr' ? 'Liposculpture HD' : 'High-Definition Liposculpture', href: '/treatments/body-contouring/high-definition-liposculpture-dubai' },
        { name: lang === 'fr' ? 'Liposuccion VASER' : 'Liposuction & VASER', href: '/treatments/body-contouring/liposuction-dubai' },
        { name: lang === 'fr' ? 'Abdominoplastie' : 'Tummy Tuck / Abdominoplasty', href: '/treatments/body-contouring/tummy-tuck-abdominoplasty-dubai' },
        { name: 'Mommy Makeover', href: '/treatments/body-contouring/mommy-makeover-dubai' },
        { name: lang === 'fr' ? 'Body Lift Circonférentiel' : 'Circumferential Body Lift', href: '/treatments/body-contouring/body-lift-dubai' },
        { name: lang === 'fr' ? 'Lifting Bras & Cuisses' : 'Arm & Thigh Lift Surgery', href: '/treatments/body-contouring/arm-lift-brachioplasty-dubai' },
      ],
    },
    {
      id: 'body-fillers-contouring',
      num: '06',
      name: lang === 'fr' ? 'Fillers Corporels' : 'Body Fillers',
      href: '/treatments/body-fillers-contouring',
      icon: Droplets,
      count: 3,
      procedures: [
        { name: lang === 'fr' ? 'Hip Dips (Lipofilling)' : 'Hip-Dip Correction (Fat)', href: '/treatments/body-fillers-contouring/hip-dip-correction-fat-transfer-dubai' },
        { name: lang === 'fr' ? 'Hip Dips (Fillers)' : 'Hip-Dip Correction (Fillers)', href: '/treatments/body-fillers-contouring/hip-dip-correction-fillers-dubai' },
        { name: lang === 'fr' ? 'Comblement Corporel' : 'Body Fillers', href: '/treatments/body-fillers-contouring/body-fillers-dubai' },
      ],
    },
    {
      id: 'female-intimate-surgery',
      num: '07',
      name: lang === 'fr' ? 'Intime Féminin' : 'Female Intimate',
      href: '/treatments/female-intimate-surgery',
      icon: Building2,
      count: 6,
      procedures: [
        { name: lang === 'fr' ? 'Nymphoplastie / Labiaplastie' : 'Labiaplasty (ISGAPS)', href: '/treatments/female-intimate-surgery/labiaplasty-dubai' },
        { name: lang === 'fr' ? 'Réduction des Lèvres' : 'Labia & Hood Reduction', href: '/treatments/female-intimate-surgery/labia-reduction-dubai' },
        { name: lang === 'fr' ? 'Médecine & Rajeunissement' : 'Genital Rejuvenation', href: '/treatments/female-intimate-surgery/genital-rejuvenation-dubai' },
        { name: lang === 'fr' ? 'Reconstruction Génitale' : 'Genital Reconstruction', href: '/treatments/female-intimate-surgery/genital-reconstruction-dubai' },
      ],
    },
    {
      id: 'male-intimate-surgery',
      num: '08',
      name: lang === 'fr' ? 'Intime Masculin' : 'Male Intimate',
      href: '/treatments/male-intimate-surgery',
      icon: UserCheck,
      count: 1,
      procedures: [
        { name: lang === 'fr' ? 'Procédures Intimes Masculines' : 'Male Genital Procedures', href: '/treatments/male-intimate-surgery/male-genital-aesthetic-procedures-dubai' },
      ],
    },
    {
      id: 'energy-based-treatments',
      num: '09',
      name: lang === 'fr' ? 'Technologies Énergétiques' : 'Energy-Based',
      href: '/treatments/energy-based-treatments',
      icon: Zap,
      count: 5,
      procedures: [
        { name: lang === 'fr' ? 'Traitements Lasers' : 'Laser Skin Resurfacing', href: '/treatments/energy-based-treatments/laser-treatments-dubai' },
        { name: 'Virtue RF & Radiofrequency', href: '/treatments/energy-based-treatments/virtue-rf-dubai' },
        { name: lang === 'fr' ? 'Ultrasons Focalisés (HIFU)' : 'HIFU Ultrasound', href: '/treatments/energy-based-treatments/ultrasound-based-treatments-dubai' },
        { name: 'Teslaformer Muscle', href: '/treatments/energy-based-treatments/teslaformer-muscle-stimulation-dubai' },
      ],
    },
    {
      id: 'reconstructive-surgery',
      num: '10',
      name: lang === 'fr' ? 'Reconstructrice' : 'Reconstructive',
      href: '/treatments/reconstructive-surgery',
      icon: Stethoscope,
      count: 7,
      procedures: [
        { name: lang === 'fr' ? 'Lambeau MNT (Nez)' : 'MNT Flap (Nasal Tip)', href: '/treatments/reconstructive-surgery/mnt-flap-reconstruction-dubai' },
        { name: lang === 'fr' ? 'Lambeau PHAT (Oreille)' : 'PHAT Flap (Auricular)', href: '/treatments/reconstructive-surgery/phat-flap-reconstruction-dubai' },
        { name: lang === 'fr' ? 'Cancers Cutanés Nez & Oreille' : 'Skin-Cancer Nose & Ear', href: '/treatments/reconstructive-surgery/skin-cancer-related-nose-reconstruction-dubai' },
        { name: lang === 'fr' ? 'Reconstruction Sein & Main' : 'Breast & Hand Surgery', href: '/treatments/reconstructive-surgery/hand-surgery-reconstruction-dubai' },
      ],
    },
  ]

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/treatments', label: t.nav.treatments, hasDropdown: true },
    { href: '/research-publications', label: t.nav.research },
    { href: '/education', label: t.nav.education },
    { href: '/patient-stories', label: t.nav.stories },
    { href: '/contact', label: t.nav.contact },
  ]

  return (
    <>
      <div className="bg-[#F4F0E8] text-[#222522] text-xs border-b border-[#D9D0C3] hidden md:block select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm bg-[#EAE4DC] text-[#222522] text-[11px] font-medium border border-[#D9D0C3]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A58C6A]"></span>
              <span>
                {lang === 'fr'
                  ? 'FMC Medical Center, Dubaï • Consultations sur Rendez-vous'
                  : 'FMC Medical Center, Dubai • Clinical Consultations'}
              </span>
            </span>

            <span className="text-[#77766F] text-[11px] hidden xl:inline">
              CFCPRE (France) &bull; FEBOPRAS (Europe) &bull; CDOM 75 &bull; DHA Licensed
            </span>
          </div>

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
              <span>{lang === 'fr' ? 'Conciergerie WhatsApp' : 'WhatsApp Concierge'}</span>
            </a>

            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 text-[#77766F] hover:text-[#222522] transition-colors uppercase font-mono font-bold pl-3 border-l border-[#D9D0C3]"
              title={lang === 'en' ? 'Passer en français' : 'Switch to English'}
              aria-label="Toggle language"
            >
              <Globe size={12} />
              <span>{lang === 'en' ? 'FR' : 'EN'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main sticky header: relative anchor keeps viewport-clamped mega-menu centered reliably */}
      <header
        ref={dropdownWrapperRef}
        className={`sticky top-0 z-50 bg-white transition-all duration-300 border-b border-[#D9D0C3] ${
          isScrolled ? 'shadow-subtle py-2 sm:py-3 bg-white/95 backdrop-blur-md' : 'py-3 sm:py-4 bg-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3.5 group py-0.5 max-w-[220px] sm:max-w-none shrink min-w-0">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-sm bg-[#222522] text-[#F4F0E8] flex items-center justify-center shrink-0 group-hover:bg-[#A58C6A] transition-colors shadow-subtle border border-[#222522]">
                <span className="font-serif font-semibold text-xs sm:text-base tracking-widest">MS</span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-base sm:text-xl xl:text-2xl font-serif font-medium text-[#222522] tracking-normal group-hover:text-[#A58C6A] transition-colors leading-tight truncate">
                  Dr. Matt Stefanelli
                </span>
                <span className="text-[9px] sm:text-[10px] tracking-[0.2em] uppercase font-medium text-[#77766F] hidden sm:block truncate">
                  {lang === 'fr' ? 'Chirurgien Plasticien • Anatomiste • Dubaï' : 'Plastic Surgeon • Anatomist • Dubai'}
                </span>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center space-x-3.5 xl:space-x-5 2xl:space-x-7 text-xs xl:text-[13px] font-medium text-[#222522] tracking-wider uppercase whitespace-nowrap">
              {navLinks.map((item) => {
                const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))

                if (item.hasDropdown) {
                  return (
                    <div
                      key={item.href}
                      className="static"
                      onMouseEnter={openDropdown}
                      onMouseLeave={scheduleCloseDropdown}
                    >
                      <div className="flex items-center gap-1">
                        <Link
                          href={item.href}
                          onFocus={openDropdown}
                          className={`py-2 transition-colors hover:text-[#A58C6A] ${
                            isActive ? 'text-[#A58C6A] font-semibold' : 'text-[#222522]'
                          }`}
                        >
                          <span>{item.label}</span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => setTreatmentsDropdown((prev) => !prev)}
                          aria-expanded={treatmentsDropdown}
                          aria-haspopup="true"
                          aria-controls="treatments-mega-menu"
                          aria-label={lang === 'fr' ? 'Afficher le menu des traitements' : 'Toggle Treatments Menu'}
                          className="p-1 rounded-sm hover:text-[#A58C6A] focus:outline-none focus:ring-1 focus:ring-[#A58C6A]"
                        >
                          <ChevronDown
                            size={13}
                            className={`transition-transform duration-200 ${
                              treatmentsDropdown ? 'rotate-180 text-[#A58C6A]' : 'text-[#77766F]'
                            }`}
                          />
                        </button>
                      </div>

                      {/* Viewport-Constrained Scrollable Mega-Menu (Never clips below viewport) */}
                      {treatmentsDropdown && (
                        <div
                          onMouseEnter={openDropdown}
                          onMouseLeave={scheduleCloseDropdown}
                          className="absolute left-0 right-0 top-full pt-0.5 z-50 px-4 sm:px-6 lg:px-8"
                        >
                          <div
                            id="treatments-mega-menu"
                            className={`mx-auto max-w-7xl bg-white border border-[#D9D0C3] rounded-sm shadow-elevated flex flex-col overflow-hidden ${
                              isScrolled
                                ? 'max-h-[calc(100vh-84px)]'
                                : 'max-h-[calc(100vh-118px)]'
                            }`}
                          >
                            {/* Scrollable inner 5x2 Grid covering ALL 10 Treatment Categories */}
                            <div className="p-5 lg:p-6 overflow-y-auto overscroll-contain grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-x-5 gap-y-5">
                              {allCategoryMenus.map((cat) => (
                                <div
                                  key={cat.id}
                                  className="space-y-2 border-b xl:border-b-0 xl:border-r border-[#D9D0C3]/50 pb-3 xl:pb-0 xl:pr-4 last:border-r-0"
                                >
                                  <Link
                                    href={cat.href}
                                    onClick={() => setTreatmentsDropdown(false)}
                                    className="group/col pb-1.5 border-b border-[#D9D0C3] flex items-center justify-between gap-2"
                                  >
                                    <div>
                                      <span className="text-[9px] font-mono tracking-wider uppercase text-[#A58C6A] block font-semibold">
                                        {cat.num} &bull; {cat.count} {cat.count === 1 ? 'Proc' : 'Procs'}
                                      </span>
                                      <h4 className="font-serif font-medium text-sm lg:text-base text-[#222522] group-hover/col:text-[#A58C6A] transition-colors leading-tight whitespace-normal">
                                        {cat.name}
                                      </h4>
                                    </div>
                                    <ArrowRight size={11} className="text-[#A58C6A] shrink-0 opacity-70 group-hover/col:opacity-100" />
                                  </Link>
                                  <ul className="space-y-1">
                                    {cat.procedures.map((proc, pIdx) => (
                                      <li key={pIdx}>
                                        <Link
                                          href={proc.href}
                                          onClick={() => setTreatmentsDropdown(false)}
                                          className="text-[11px] lg:text-xs text-[#222522] hover:text-[#A58C6A] py-0.5 transition-colors leading-snug block font-light whitespace-normal normal-case tracking-normal hover:underline"
                                        >
                                          {proc.name}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>

                            {/* Pinned Bottom Bar */}
                            <div className="px-5 py-2.5 bg-[#FAF8F5] border-t border-[#D9D0C3] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#77766F] shrink-0">
                              <span className="flex items-center gap-1.5 normal-case tracking-normal">
                                <ShieldCheck size={14} className="text-[#A58C6A] shrink-0" />
                                <span>
                                  {lang === 'fr'
                                    ? 'Dr. Matt Stefanelli • 10 Disciplines • 66 Actes Documentés'
                                    : 'Dr. Matt Stefanelli • 10 Clinical Disciplines • 66 Documented Procedures'}
                                </span>
                              </span>
                              <Link
                                href="/treatments"
                                onClick={() => setTreatmentsDropdown(false)}
                                className="text-[#222522] hover:text-[#A58C6A] font-semibold flex items-center gap-1 uppercase tracking-wider font-mono transition-colors"
                              >
                                <span>
                                  {lang === 'fr' ? 'Voir Tout le Catalogue →' : 'View Full Catalogue →'}
                                </span>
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

            <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
              <Link
                href="/book-consultation"
                className="sm:hidden px-2.5 py-1 rounded-sm bg-[#222522] hover:bg-[#A58C6A] text-[#F4F0E8] text-[10px] font-medium tracking-wider uppercase inline-flex items-center gap-1 transition-colors shrink-0 shadow-subtle min-h-[30px]"
              >
                <span>{lang === 'fr' ? 'RDV' : 'Book'}</span>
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

        {/* Mobile Drawer covering all 10 categories cleanly */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#F4F0E8] border-b border-[#D9D0C3] px-4 pt-4 pb-8 space-y-4 max-h-[82vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#D9D0C3] pb-3">
              <span className="text-[11px] text-[#77766F] font-semibold uppercase tracking-wider">
                {lang === 'fr' ? 'Navigation' : 'Clinical Navigation'}
              </span>
              <button
                onClick={toggleLang}
                className="text-xs text-[#222522] border border-[#D9D0C3] px-2.5 py-1 rounded-sm font-mono font-medium bg-white"
              >
                {lang === 'en' ? 'Switch to Français' : 'Passer en English'}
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

                      {mobileTreatmentsOpen && (
                        <div className="pl-2 py-2 space-y-2 border-l-2 border-[#A58C6A]/40 my-1">
                          <Link
                            href="/treatments"
                            onClick={() => setMobileMenuOpen(false)}
                            className="text-xs font-semibold text-[#A58C6A] block py-1.5 bg-white px-2.5 rounded-sm border border-[#D9D0C3]"
                          >
                            {lang === 'fr' ? 'Toutes les 10 Catégories →' : 'Browse All 10 Categories →'}
                          </Link>

                          <div className="grid grid-cols-1 gap-2 pt-1">
                            {allCategoryMenus.map((group) => {
                              const GroupIcon = group.icon
                              return (
                                <div key={group.id} className="bg-white rounded-sm border border-[#D9D0C3] overflow-hidden">
                                  <Link
                                    href={group.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="text-xs text-[#222522] hover:text-[#A58C6A] flex items-center justify-between p-2.5 bg-[#FAF8F5] font-medium"
                                  >
                                    <span className="flex items-center gap-2">
                                      <GroupIcon size={13} className="text-[#A58C6A]" />
                                      <span className="font-semibold">{group.name}</span>
                                    </span>
                                    <span className="text-[10px] font-mono text-[#A58C6A] uppercase font-semibold">
                                      ({group.count}) &rarr;
                                    </span>
                                  </Link>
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
                href={buildWhatsAppUrl({ language: lang })}
                variant="secondary"
                size="md"
                className="w-full justify-center min-h-[44px]"
                external
              >
                <WhatsAppIcon size={16} color="#A58C6A" />
                <span>+971 52 210 0080 (WhatsApp)</span>
              </Button>
            </div>
          </div>
        )}
      </header>
    </>
  )
}
