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
  Microscope,
  Users,
  Video,
  ArrowRight,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { SITE_IMAGES } from '@/lib/images'

export const metadata = {
  title: 'Education & International Activities | Dr. Matt Stefanelli',
  description:
    'Discover iClass Anatomy, IDISSECT Dubai cadaver courses, international surgical faculty roles, and humanitarian volunteer missions led by Dr. Matt Stefanelli.',
}

export default function EducationPage() {
  return (
    <div className="w-full flex flex-col bg-[#F4F0E8]">
      {/* Editorial Page Hero — Warm Ivory Canvas with Symposium Photography */}
      <section className="bg-[#F4F0E8] text-[#222522] py-16 md:py-20 border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2 text-xs text-[#77766F] font-medium font-sans">
                <Link href="/" className="hover:text-[#A58C6A] transition-colors">Home</Link>
                <ChevronRight size={12} className="text-[#A58C6A]" />
                <span className="text-[#222522] font-semibold">Education &amp; Global Activities</span>
              </div>

              <div className="space-y-3">
                <Badge variant="accent">Anatomical Education &amp; Academic Leadership</Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#222522] tracking-tight leading-[1.08]">
                  Education &amp; International Activities
                </h1>
                <p className="text-sm sm:text-base text-[#222522] max-w-2xl leading-relaxed font-light">
                  Dr. Matt Stefanelli is an internationally recognized anatomist and educator for plastic
                  surgeons and aesthetic physicians. Through iClass Anatomy, IDISSECT Dubai cadaver
                  workshops, and global faculty engagements, he advances patient safety and surgical
                  rigor worldwide.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="https://iclassanatomy.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#222522] hover:bg-[#A58C6A] text-[#F4F0E8] px-5 py-3 rounded-sm text-xs font-semibold tracking-wider uppercase transition-colors shadow-subtle font-sans"
                >
                  <span>Visit Official iClass Anatomy Platform</span>
                  <ExternalLink size={13} />
                </a>
                <Button href="/research-publications" variant="outline" size="md">
                  <span>View 14 Publications</span>
                </Button>
              </div>
            </div>

            {/* iClass Anatomy Symposium Photography */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-[#D9D0C3] shadow-subtle group">
                <Image
                  src={SITE_IMAGES.education.src}
                  alt={SITE_IMAGES.education.alt}
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 450px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#F4F0E8] bg-[#222522]/90 px-2.5 py-1 rounded-sm border border-[#D9D0C3]/30">
                    Scientific Faculty
                  </span>
                  <p className="text-base font-serif font-normal mt-1.5 text-white">
                    iClass Anatomy International Symposium
                  </p>
                  <p className="text-[11px] text-[#D9D0C3] font-light">
                    Cadaveric dissection masterclasses for global plastic surgeons
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION: iCLASS ANATOMY — Pure White Background */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6 text-[#222522] leading-relaxed text-sm sm:text-base font-light">
              <Badge variant="accent">Co-Founded 2014</Badge>
              <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#222522] leading-tight">
                iClass Anatomy: Bridging Dissection with Injection Safety
              </h2>
              <div className="w-16 h-0.5 bg-[#A58C6A]" />

              <p>
                In 2014, Dr. Matt Stefanelli co-founded <strong className="font-semibold text-[#222522]">iClass Anatomy</strong> alongside
                world-renowned Professor Christian Dumontier. The institution was created to address
                a vital need in modern aesthetic medicine: providing doctors with practical
                cadaveric anatomical knowledge to eliminate vascular complications.
              </p>

              <p>
                As <strong className="font-semibold text-[#222522]">Scientific Director</strong>, Dr. Stefanelli organizes hands-on fresh
                cadaver dissection workshops and comprehensive online modules in Paris and Dubai,
                including an intensive nine-hour video webinar curriculum accessed by thousands of
                practitioners worldwide.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-[#FAF8F5] p-5 border border-[#D9D0C3] rounded-sm">
                  <p className="font-serif font-normal text-[#222522] text-base">Paris &amp; Dubai Centers</p>
                  <p className="text-xs text-[#77766F] mt-1 font-light leading-relaxed">
                    Dual international hubs hosting regular hands-on cadaver dissection courses.
                  </p>
                </div>
                <div className="bg-[#FAF8F5] p-5 border border-[#D9D0C3] rounded-sm">
                  <p className="font-serif font-normal text-[#222522] text-base">9-Hour Master Curriculum</p>
                  <p className="text-xs text-[#77766F] mt-1 font-light leading-relaxed">
                    Global digital curriculum teaching facial danger zones and layer navigation.
                  </p>
                </div>
              </div>
            </div>

            {/* IDISSECT Dubai Card with Dissection Lab Photo */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative aspect-[16/10] rounded-sm overflow-hidden border border-[#D9D0C3] shadow-subtle group">
                <Image
                  src={SITE_IMAGES.anatomyEducation.src}
                  alt={SITE_IMAGES.anatomyEducation.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/85 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-[10px] font-mono text-[#F4F0E8] uppercase tracking-wider px-2.5 py-1 rounded-sm bg-[#222522]/90 border border-[#D9D0C3]/30">
                  IDISSECT Dubai Cadaver Lab
                </span>
              </div>

              <div className="bg-[#FAF8F5] text-[#222522] p-6 sm:p-7 rounded-sm shadow-subtle space-y-3 border border-[#D9D0C3]">
                <h3 className="text-xl font-serif font-normal text-[#222522]">IDISSECT Dubai</h3>
                <p className="text-xs sm:text-sm text-[#222522] leading-relaxed font-light">
                  Dr. Stefanelli is co-founder of <strong className="font-semibold text-[#222522]">IDISSECT</strong>, organizing landmark Dubai
                  cadaver dissection workshops for plastic surgeons, dermatologists, and aesthetic
                  physicians.
                </p>
                <div className="pt-2 text-xs text-[#77766F] space-y-2">
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#A58C6A] shrink-0" />
                    <span>10th and 12th Dubai Anatomy Workshops</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#A58C6A] shrink-0" />
                    <span>Real-time ultrasound guidance masterclasses</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#A58C6A] shrink-0" />
                    <span>iClass Hand extremity surgery curriculum</span>
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION: CONFERENCES & INTERNATIONAL FACULTY — Warm Ivory Canvas */}
      <section className="py-20 lg:py-24 bg-[#F4F0E8] border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <Badge variant="accent">Global Keynote Speaker</Badge>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#222522]">
              International Conference Faculty
            </h2>
            <div className="w-16 h-0.5 bg-[#A58C6A] mx-auto" />
            <p className="text-xs sm:text-sm text-[#77766F]">
              Invited lecturer and faculty member at premier worldwide surgical and aesthetic conferences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-7 rounded-sm border border-[#D9D0C3] shadow-subtle space-y-3">
              <span className="text-[10px] font-mono font-bold text-[#A58C6A] bg-[#FAF8F5] px-2.5 py-1 rounded-sm border border-[#D9D0C3]">
                Paris, France
              </span>
              <h3 className="font-serif font-normal text-[#222522] text-xl">IMCAS World Congress</h3>
              <p className="text-xs text-[#77766F] leading-relaxed font-light">
                Regular scientific faculty presenting cadaver dissection masterclasses, buttock anatomy,
                and filler complication management.
              </p>
            </div>

            <div className="bg-white p-7 rounded-sm border border-[#D9D0C3] shadow-subtle space-y-3">
              <span className="text-[10px] font-mono font-bold text-[#A58C6A] bg-[#FAF8F5] px-2.5 py-1 rounded-sm border border-[#D9D0C3]">
                Monte Carlo, Monaco
              </span>
              <h3 className="font-serif font-normal text-[#222522] text-xl">AMWC Aesthetic World Congress</h3>
              <p className="text-xs text-[#77766F] leading-relaxed font-light">
                Keynote presentations on ultrasound-guided gluteal remodeling and high-definition lipo anatomy.
              </p>
            </div>

            <div className="bg-white p-7 rounded-sm border border-[#D9D0C3] shadow-subtle space-y-3">
              <span className="text-[10px] font-mono font-bold text-[#A58C6A] bg-[#FAF8F5] px-2.5 py-1 rounded-sm border border-[#D9D0C3]">
                Dubai, UAE
              </span>
              <h3 className="font-serif font-normal text-[#222522] text-xl">Dubai Derma &amp; MEGO</h3>
              <p className="text-xs text-[#77766F] leading-relaxed font-light">
                Middle Eastern conference chairing and anatomy workshops focused on regional patient demographics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: HUMANITARIAN RECONSTRUCTIVE MISSIONS — Deep Charcoal Feature Container */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#222522] text-[#F4F0E8] rounded-sm p-8 sm:p-12 lg:p-14 space-y-6 border border-[#D9D0C3]/20 shadow-corporate">
            <span className="text-[10px] font-mono tracking-widest text-[#A58C6A] uppercase px-3 py-1 bg-white/5 rounded-full border border-[#A58C6A]/40 font-semibold inline-block">
              Humanitarian Commitment
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#F4F0E8] leading-tight">
              WORLDPLAST Charity Foundation
            </h2>
            <p className="text-sm sm:text-base text-[#D9D0C3] leading-relaxed max-w-3xl font-light">
              As founder member and General Secretary of the WORLDPLAST Foundation, Dr. Matt Stefanelli leads
              volunteer medical teams providing pro bono plastic and reconstructive surgery to underserved
              communities worldwide.
            </p>
            <div className="pt-2">
              <Button href="/about" variant="secondary" size="md">
                <span>Learn More in Biography</span>
                <ArrowRight size={14} />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
