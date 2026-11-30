import React from 'react'
import Link from 'next/link'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Shield,
  FileText,
  ExternalLink,
  Award,
  BookOpen,
  ArrowRight,
  GraduationCap,
  Sparkles,
  ShieldCheck,
} from 'lucide-react'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#153C46] text-white pt-16 pb-12 relative overflow-hidden select-none border-t border-[#347F7C]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          
          {/* Col 1: Identity & Credentials (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-white text-[#153C46] flex items-center justify-center shrink-0 shadow-sm">
                <span className="font-serif font-bold text-base">MS</span>
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-white tracking-wide">
                  Dr. Matt Stefanelli
                </h3>
                <p className="text-[11px] text-[#DCEBE9] uppercase tracking-wider font-semibold">
                  MD, MBA, FEBOPRAS
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#E7EEEE] leading-relaxed font-normal">
              French and European Board-Certified Plastic, Reconstructive &amp; Aesthetic Surgeon and
              Anatomist. Scientific Director of iClass Anatomy, practicing at FMC Medical Center, Dubai, UAE.
            </p>

            <div className="pt-2 text-xs text-[#E7EEEE] space-y-2.5 font-normal">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#347F7C] shrink-0"></span>
                <span>Collège Français de Chirurgie Plastique (CFCPRE)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#347F7C] shrink-0"></span>
                <span>European Board Fellow (FEBOPRAS / EBOPRAS)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#347F7C] shrink-0"></span>
                <span>Paris Medical Council (CDOM 75 / RPPS)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#347F7C] shrink-0"></span>
                <span>Licensed by Dubai Health Authority (DHA)</span>
              </div>
            </div>
          </div>

          {/* Col 2: Surgical Specializations (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/15 pb-2">
              Anatomical Specializations
            </h4>
            <ul className="text-xs space-y-2.5 text-[#E7EEEE]">
              <li>
                <Link href="/treatments/face-surgery" className="text-[#E7EEEE] hover:text-[#DCEBE9] transition-colors block">
                  &bull; Face Surgery (Deep Plane &amp; SMAS)
                </Link>
              </li>
              <li>
                <Link href="/treatments/breast-surgery" className="text-[#E7EEEE] hover:text-[#DCEBE9] transition-colors block">
                  &bull; Breast Surgery (Augmentation &amp; Explant)
                </Link>
              </li>
              <li>
                <Link href="/treatments/buttock-surgery" className="text-[#E7EEEE] hover:text-[#DCEBE9] transition-colors block">
                  &bull; #FrenchButtReshaping (Ultrasound BBL)
                </Link>
              </li>
              <li>
                <Link href="/treatments/body-contouring" className="text-[#E7EEEE] hover:text-[#DCEBE9] transition-colors block">
                  &bull; Body Contouring (Total Definer Liposculpture)
                </Link>
              </li>
              <li>
                <Link href="/treatments/female-intimate-surgery" className="text-[#E7EEEE] hover:text-[#DCEBE9] transition-colors block">
                  &bull; Intimate Aesthetic Surgery (ISGAPS)
                </Link>
              </li>
              <li>
                <Link href="/treatments/non-surgical-facial" className="text-[#E7EEEE] hover:text-[#DCEBE9] transition-colors block">
                  &bull; Non-Surgical Aesthetics (Ultrasound Fillers)
                </Link>
              </li>
              <li>
                <Link href="/treatments/reconstructive-surgery" className="text-[#E7EEEE] hover:text-[#DCEBE9] transition-colors block">
                  &bull; Reconstructive Surgery (MNT &amp; PHAT Flaps)
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Academic & Education (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/15 pb-2">
              Academic &amp; Research
            </h4>
            <ul className="text-xs space-y-2.5 text-[#E7EEEE]">
              <li>
                <Link href="/research-publications" className="text-[#E7EEEE] hover:text-[#DCEBE9] transition-colors block">
                  &bull; 14 PubMed Papers
                </Link>
              </li>
              <li>
                <Link href="/education" className="text-[#E7EEEE] hover:text-[#DCEBE9] transition-colors block">
                  &bull; iClass Anatomy
                </Link>
              </li>
              <li>
                <Link href="/education" className="text-[#E7EEEE] hover:text-[#DCEBE9] transition-colors block">
                  &bull; IDISSECT Dubai
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[#E7EEEE] hover:text-[#DCEBE9] transition-colors block">
                  &bull; WORLDPLAST Foundation
                </Link>
              </li>
              <li>
                <Link href="/patient-stories" className="text-[#E7EEEE] hover:text-[#DCEBE9] transition-colors block">
                  &bull; Patient Stories
                </Link>
              </li>
              <li>
                <Link href="/consent" className="text-[#E7EEEE] hover:text-[#DCEBE9] transition-colors block">
                  &bull; Consent Protocol
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Dubai Practice Location (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/15 pb-2">
              Dubai Consultation Suite
            </h4>
            <div className="text-xs space-y-3 text-[#E7EEEE]">
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-[#DCEBE9] shrink-0 mt-0.5" />
                <span>FMC Medical Center, Villa 5, Al Wasl Road, Umm Suqeim 3, Dubai, UAE</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={15} className="text-[#DCEBE9] shrink-0" />
                <a href="tel:+971522100080" className="text-white hover:text-[#DCEBE9] font-mono font-medium transition-colors">
                  +971 52 210 0080
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock size={15} className="text-[#DCEBE9] shrink-0" />
                <span>Saturday &ndash; Thursday: 10:00 &ndash; 20:00</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-[#347F7C] hover:bg-[#296563] text-white text-xs font-semibold transition-colors shadow-sm border border-white/20"
              >
                <WhatsAppIcon size={16} color="#25D366" />
                <span>WhatsApp Concierge</span>
              </a>
            </div>
          </div>

        </div>

        {/* Legal & Regulatory Sub-footer: 100% visible, crisp high-contrast text */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#E7EEEE] font-normal">
          <p>
            &copy; {new Date().getFullYear()} Dr. Matt Stefanelli, MD, MBA, FEBOPRAS. All rights reserved.
          </p>

          <div className="flex items-center space-x-6 text-xs text-[#E7EEEE]">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/consent" className="hover:text-white transition-colors">
              Patient Consent
            </Link>
          </div>
        </div>

      </div>
    </footer>
  )
}
