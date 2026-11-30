import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Globe,
  GraduationCap,
  Heart,
  MapPin,
  Microscope,
  Users,
  Video,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { SITE_IMAGES } from '@/lib/images'

export const metadata = {
  title: 'Education & International Activities | Dr. Matt Stefanelli',
  description:
    'Discover iClass Anatomy, IDISSECT Dubai cadaver courses, international surgical faculty roles, and humanitarian volunteer missions led by Dr. Matt Stefanelli.',
}

export default function EducationPage() {
  return (
    <div className="w-full flex flex-col bg-white">
      {/* Editorial Page Hero — Mist Grey Background with Local Education Symposium Photo */}
      <section className="bg-[#F2F6F6] text-[#263B42] py-16 md:py-20 border-b border-[#E7EEEE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2 text-xs text-[#71818A] font-medium">
                <Link href="/" className="hover:text-[#347F7C] transition-colors">Home</Link>
                <ChevronRight size={12} />
                <span className="text-[#153C46] font-semibold">Education &amp; Global Activities</span>
              </div>

              <div className="space-y-3">
                <Badge variant="primary">Anatomical Education &amp; Academic Leadership</Badge>
                <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[#153C46] tracking-tight">
                  Education &amp; International Activities
                </h1>
                <p className="text-sm sm:text-base text-[#263B42] max-w-2xl leading-relaxed">
                  Dr. Matt Stefanelli is an internationally recognized anatomist and educator for plastic
                  surgeons and aesthetic physicians. Through iClass Anatomy, IDISSECT Dubai cadaver
                  workshops, and global faculty engagements, he advances patient safety and surgical
                  rigor worldwide.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href="https://iclassanatomy.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#153C46] hover:bg-[#347F7C] text-white px-5 py-2.5 rounded text-xs font-semibold tracking-wider uppercase transition-colors shadow-subtle"
                >
                  <span>Visit Official iClass Anatomy Platform</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>

            {/* iClass Anatomy Symposium Photography */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-[#E7EEEE] shadow-corporate group">
                <Image
                  src={SITE_IMAGES.education.src}
                  alt={SITE_IMAGES.education.alt}
                  fill
                  priority
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 450px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#153C46]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#DCEBE9] bg-[#153C46]/80 px-2 py-0.5 rounded">
                    Scientific Faculty
                  </span>
                  <p className="text-sm font-serif font-bold mt-1 text-white">
                    iClass Anatomy International Symposium
                  </p>
                  <p className="text-[11px] text-[#E7EEEE]">
                    Cadaveric dissection masterclasses for global plastic surgeons
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION: iCLASS ANATOMY — Pure White Background */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#E7EEEE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6 text-[#263B42] leading-relaxed text-sm sm:text-base font-normal">
              <Badge variant="accent">Co-Founded 2014</Badge>
              <h2 className="text-3xl font-serif font-bold text-[#153C46] leading-tight">
                iClass Anatomy: Bridging Dissection with Injection Safety
              </h2>
              <div className="w-16 h-0.5 bg-[#347F7C]" />

              <p>
                In 2014, Dr. Matt Stefanelli co-founded <strong>iClass Anatomy</strong> alongside
                world-renowned Professor Christian Dumontier. The institution was created to address
                a vital need in modern aesthetic medicine: providing doctors with practical
                cadaveric anatomical knowledge to eliminate vascular complications.
              </p>

              <p>
                As <strong>Scientific Director</strong>, Dr. Stefanelli organizes hands-on fresh
                cadaver dissection workshops and comprehensive online modules in Paris and Dubai,
                including an intensive nine-hour video webinar curriculum accessed by thousands of
                practitioners worldwide.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-[#F2F6F6] p-4 border border-[#E7EEEE] rounded-lg">
                  <p className="font-bold text-[#153C46] text-sm font-serif">Paris &amp; Dubai Centers</p>
                  <p className="text-xs text-[#71818A] mt-1">
                    Dual international hubs hosting regular cadaver dissection courses.
                  </p>
                </div>
                <div className="bg-[#F2F6F6] p-4 border border-[#E7EEEE] rounded-lg">
                  <p className="font-bold text-[#153C46] text-sm font-serif">9-Hour Master Curriculum</p>
                  <p className="text-xs text-[#71818A] mt-1">
                    Global digital curriculum teaching facial danger zones and layer navigation.
                  </p>
                </div>
              </div>
            </div>

            {/* IDISSECT Dubai Card with Dissection Lab Photo */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative aspect-[16/10] rounded-lg overflow-hidden border border-[#E7EEEE] shadow-subtle">
                <Image
                  src={SITE_IMAGES.anatomyEducation.src}
                  alt={SITE_IMAGES.anatomyEducation.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#153C46]/80 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-2.5 text-[10px] font-mono text-white uppercase tracking-wider px-2 py-0.5 rounded bg-[#153C46]/80">
                  IDISSECT Dubai Cadaver Lab
                </span>
              </div>

              <div className="bg-[#F2F6F6] text-[#263B42] p-6 rounded-lg shadow-subtle space-y-3 border border-[#E7EEEE]">
                <h3 className="text-xl font-serif font-bold text-[#153C46]">IDISSECT Dubai</h3>
                <p className="text-xs sm:text-sm text-[#263B42] leading-relaxed">
                  Dr. Stefanelli is co-founder of <strong>IDISSECT</strong>, organizing landmark Dubai
                  cadaver dissection workshops for plastic surgeons, dermatologists, and aesthetic
                  physicians.
                </p>
                <div className="pt-2 text-xs text-[#71818A] space-y-2">
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#347F7C] shrink-0" />
                    <span>10th and 12th Dubai Anatomy Workshops</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#347F7C] shrink-0" />
                    <span>Real-time ultrasound guidance masterclasses</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#347F7C] shrink-0" />
                    <span>iClass Hand extremity surgery curriculum</span>
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION: CONFERENCES & INTERNATIONAL FACULTY — Mist Grey Background */}
      <section className="py-20 lg:py-24 bg-[#F2F6F6] border-b border-[#E7EEEE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <Badge variant="accent">Global Keynote Speaker</Badge>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#153C46]">
              International Conference Faculty
            </h2>
            <div className="w-24 h-0.5 bg-[#347F7C] mx-auto" />
            <p className="text-xs sm:text-sm text-[#71818A]">
              Invited lecturer and faculty member at premier worldwide surgical and aesthetic conferences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg border border-[#E7EEEE] shadow-subtle space-y-3">
              <span className="text-[10px] font-mono font-bold text-[#153C46] bg-[#DCEBE9] px-2.5 py-0.5 rounded">
                Paris, France
              </span>
              <h3 className="font-serif font-bold text-[#153C46] text-base">IMCAS World Congress</h3>
              <p className="text-xs text-[#71818A] leading-relaxed">
                Regular scientific faculty presenting cadaver dissection masterclasses, buttock anatomy,
                and filler complication management.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border border-[#E7EEEE] shadow-subtle space-y-3">
              <span className="text-[10px] font-mono font-bold text-[#153C46] bg-[#DCEBE9] px-2.5 py-0.5 rounded">
                Monte Carlo, Monaco
              </span>
              <h3 className="font-serif font-bold text-[#153C46] text-base">AMWC Aesthetic World Congress</h3>
              <p className="text-xs text-[#71818A] leading-relaxed">
                Keynote presentations on ultrasound-guided gluteal remodeling and high-definition lipo anatomy.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border border-[#E7EEEE] shadow-subtle space-y-3">
              <span className="text-[10px] font-mono font-bold text-[#153C46] bg-[#DCEBE9] px-2.5 py-0.5 rounded">
                Dubai, UAE
              </span>
              <h3 className="font-serif font-bold text-[#153C46] text-base">Dubai Derma &amp; MEGO</h3>
              <p className="text-xs text-[#71818A] leading-relaxed">
                Middle Eastern conference chairing and anatomy workshops focused on regional patient demographics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: HUMANITARIAN RECONSTRUCTIVE MISSIONS — Deep Petrol Feature Container */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#153C46] text-white rounded-lg p-8 sm:p-12 space-y-6 shadow-corporate">
            <Badge variant="accent">Humanitarian Commitment</Badge>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
              WORLDPLAST Charity Foundation
            </h2>
            <p className="text-sm sm:text-base text-[#E7EEEE] leading-relaxed max-w-3xl font-light">
              As founder member and General Secretary of the WORLDPLAST Foundation, Dr. Matt Stefanelli leads
              volunteer medical teams providing pro bono plastic and reconstructive surgery to underserved
              communities worldwide.
            </p>
            <div className="pt-2">
              <Button href="/about" variant="secondary" size="md">
                <span>Learn More in Biography</span>
                <ChevronRight size={14} />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
