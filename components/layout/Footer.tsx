'use client'

import React from 'react'
import Link from 'next/link'
import { MapPin, Phone, Clock } from 'lucide-react'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import { useLanguage } from '@/components/providers/LanguageProvider'
import dictionary from '@/data/dictionary.json'

export const Footer: React.FC = () => {
  const { lang } = useLanguage()
  const t = dictionary[lang] || dictionary.en

  return (
    <footer className="bg-[#222522] text-[#F4F0E8] pt-20 pb-12 relative overflow-hidden select-none border-t border-[#A58C6A]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#333733]">
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-sm bg-[#F4F0E8] text-[#222522] flex items-center justify-center shrink-0 shadow-sm border border-[#D9D0C3]">
                <span className="font-serif font-semibold text-base tracking-widest">MS</span>
              </div>
              <div>
                <h3 className="text-2xl font-serif font-normal text-white tracking-wide">
                  Dr. Matt Stefanelli
                </h3>
                <p className="text-[10px] text-[#A58C6A] uppercase tracking-[0.2em] font-semibold">
                  MD, MBA, FEBOPRAS
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#D9D0C3] leading-relaxed font-normal max-w-sm">
              {lang === 'fr'
                ? 'Chirurgien plasticien, reconstructeur et esthétique certifié CFCPRE (France) et EBOPRAS (Europe), anatomiste et directeur scientifique d’iClass Anatomy, exerçant à Dubaï et Paris.'
                : 'French and European board-certified plastic, reconstructive, and aesthetic surgeon and clinical anatomist. Scientific Director of iClass Anatomy, consulting in Dubai and Paris.'}
            </p>

            <div className="pt-2 text-xs text-[#D9D0C3] space-y-2.5 font-normal">
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A58C6A] shrink-0"></span>
                <span>Collège Français de Chirurgie Plastique (CFCPRE)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A58C6A] shrink-0"></span>
                <span>European Board Fellow (FEBOPRAS / EBOPRAS)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A58C6A] shrink-0"></span>
                <span>Paris Medical Council (CDOM 75)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A58C6A] shrink-0"></span>
                <span>Licensed by Dubai Health Authority (DHA)</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-xs font-semibold text-white uppercase tracking-[0.2em] border-b border-[#333733] pb-2.5">
              {t.footer.specializations}
            </h4>
            <ul className="text-xs space-y-2.5 text-[#D9D0C3]">
              <li>
                <Link href="/treatments/face-surgery" className="text-[#D9D0C3] hover:text-[#A58C6A] transition-colors block">
                  &bull; {lang === 'fr' ? 'Chirurgie du Visage' : 'Face Surgery'}
                </Link>
              </li>
              <li>
                <Link href="/treatments/non-surgical-facial" className="text-[#D9D0C3] hover:text-[#A58C6A] transition-colors block">
                  &bull; {lang === 'fr' ? 'Médecine Esthétique du Visage' : 'Non-Surgical Face Treatments'}
                </Link>
              </li>
              <li>
                <Link href="/treatments/breast-surgery" className="text-[#D9D0C3] hover:text-[#A58C6A] transition-colors block">
                  &bull; {lang === 'fr' ? 'Chirurgie Mammaire' : 'Breast Surgery'}
                </Link>
              </li>
              <li>
                <Link href="/treatments/buttock-surgery" className="text-[#D9D0C3] hover:text-[#A58C6A] transition-colors block">
                  &bull; {lang === 'fr' ? 'Remodelage des Fesses' : 'Buttock Reshaping'}
                </Link>
              </li>
              <li>
                <Link href="/treatments/body-contouring" className="text-[#D9D0C3] hover:text-[#A58C6A] transition-colors block">
                  &bull; {lang === 'fr' ? 'Remodelage Corporel' : 'Body Contouring'}
                </Link>
              </li>
              <li>
                <Link href="/treatments/female-intimate-surgery" className="text-[#D9D0C3] hover:text-[#A58C6A] transition-colors block">
                  &bull; {lang === 'fr' ? 'Chirurgie Intime (ISGAPS)' : 'Intimate Procedures (ISGAPS)'}
                </Link>
              </li>
              <li>
                <Link href="/treatments/reconstructive-surgery" className="text-[#D9D0C3] hover:text-[#A58C6A] transition-colors block">
                  &bull; {lang === 'fr' ? 'Chirurgie Reconstructrice (MNT & PHAT)' : 'Reconstructive Surgery (MNT & PHAT)'}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-xs font-semibold text-white uppercase tracking-[0.2em] border-b border-[#333733] pb-2.5">
              {t.footer.academic}
            </h4>
            <ul className="text-xs space-y-2.5 text-[#D9D0C3]">
              <li>
                <Link href="/research-publications" className="text-[#D9D0C3] hover:text-[#A58C6A] transition-colors block">
                  &bull; {lang === 'fr' ? '14 Publications Scientifiques' : '14 PubMed Publications'}
                </Link>
              </li>
              <li>
                <Link href="/education" className="text-[#D9D0C3] hover:text-[#A58C6A] transition-colors block">
                  &bull; iClass Anatomy &amp; IDISSECT
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[#D9D0C3] hover:text-[#A58C6A] transition-colors block">
                  &bull; WORLDPLAST Foundation
                </Link>
              </li>
              <li>
                <Link href="/patient-stories" className="text-[#D9D0C3] hover:text-[#A58C6A] transition-colors block">
                  &bull; {t.nav.stories}
                </Link>
              </li>
              <li>
                <Link href="/book-consultation" className="text-[#D9D0C3] hover:text-[#A58C6A] transition-colors block">
                  &bull; {t.nav.book}
                </Link>
              </li>
              <li>
                <Link href="/consent" className="text-[#D9D0C3] hover:text-[#A58C6A] transition-colors block">
                  &bull; {t.footer.consent}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-xs font-semibold text-white uppercase tracking-[0.2em] border-b border-[#333733] pb-2.5">
              {t.footer.suite}
            </h4>
            <div className="text-xs space-y-3 text-[#D9D0C3]">
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-[#A58C6A] shrink-0 mt-0.5" />
                <span>FMC Medical Center, Villa 5, Al Wasl Road, Umm Suqeim 3, Dubai, UAE</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={15} className="text-[#A58C6A] shrink-0" />
                <a href="tel:+971522100080" className="text-white hover:text-[#A58C6A] font-mono font-medium transition-colors">
                  +971 52 210 0080
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock size={15} className="text-[#A58C6A] shrink-0" />
                <span>{t.footer.hours}</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={buildWhatsAppUrl({ language: lang })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-[#A58C6A] hover:bg-[#8E7757] text-white text-xs font-semibold tracking-wide uppercase transition-colors shadow-subtle border border-[#A58C6A]"
              >
                <WhatsAppIcon size={16} color="#FFFFFF" />
                <span>{t.footer.concierge}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-[11px] text-[#77766F] leading-relaxed border-b border-[#333733] pb-4">
            {t.common.disclaimer}
          </p>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#77766F] font-normal">
            <p>
              &copy; {new Date().getFullYear()} Dr. Matt Stefanelli, MD, MBA, FEBOPRAS. {t.footer.rights}
            </p>

            <div className="flex items-center space-x-6 text-xs text-[#77766F]">
              <Link href="/privacy-policy" className="hover:text-[#D9D0C3] transition-colors">
                {t.footer.privacy}
              </Link>
              <Link href="/terms" className="hover:text-[#D9D0C3] transition-colors">
                {t.footer.terms}
              </Link>
              <Link href="/consent" className="hover:text-[#D9D0C3] transition-colors">
                {t.footer.consent}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
