import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Metadata } from 'next'
import { ChevronRight, ArrowRight } from 'lucide-react'
import { TREATMENT_CATEGORY_IMAGES } from '@/lib/images'
import { SITE_URL } from '@/lib/seo'
import treatmentsData from '@/data/treatments.json'

export const metadata: Metadata = {
  title: 'Treatments & Procedures | Dr. Matt Stefanelli, MD, FEBOPRAS',
  description:
    'Aesthetic, plastic, and reconstructive treatments in Dubai by Dr. Matt Stefanelli: face, breast, buttocks, body contouring, and reconstructive care.',
  alternates: {
    canonical: `${SITE_URL}/treatments`,
    languages: {
      'en-AE': `${SITE_URL}/treatments`,
      'fr-FR': `${SITE_URL}/treatments?lang=fr`,
    },
  },
}

const CATEGORY_DISPLAY_NAMES: Record<string, { title: string; summary: string }> = {
  'face-surgery': {
    title: 'Face',
    summary:
      'Surgical lifting, eyelid refinement, otoplasty, facial implants, and ultrasound-guided jawline fat transfer designed around retaining-ligament anatomy.',
  },
  'non-surgical-facial': {
    title: 'Non-Surgical Face',
    summary:
      'Dermal fillers, neuromodulators, polydioxanone threads, autologous PRP, and skin-quality treatments guided by vascular facial mapping.',
  },
  'breast-surgery': {
    title: 'Breast',
    summary:
      'Implant augmentation, mastopexy lifting, reduction, breast reconstruction, explant with capsulectomy, and male gynecomastia correction.',
  },
  'buttock-surgery': {
    title: 'Buttocks',
    summary:
      'French Butt Reshaping, subcutaneous fat transfer, intramuscular gluteal implants, and surgical lift governed by strict safety planes.',
  },
  'body-contouring': {
    title: 'Body Contouring',
    summary:
      'VASER and high-definition liposculpture, abdominoplasty, Mommy Makeover, circumferential body lift, and arm or thigh tightening.',
  },
  'body-fillers-contouring': {
    title: 'Body Fillers',
    summary:
      'Autologous fat grafting and biodegradable body hyaluronic acid fillers for lateral hip dips and focal soft-tissue depressions.',
  },
  'female-intimate-surgery': {
    title: 'Female Intimate',
    summary:
      'Functional and aesthetic vulvar procedures including labiaplasty, hood refinement, rejuvenation, and obstetric scar reconstruction.',
  },
  'male-intimate-surgery': {
    title: 'Male Intimate',
    summary:
      'Confidential consultations for scrotoplasty, penoscrotal webbing release, and medically supervised intimate contour options.',
  },
  'energy-based-treatments': {
    title: 'Energy-Based Treatments',
    summary:
      'Medical lasers, radiofrequency, Virtue RF microneedling, focused ultrasound (HIFU), and Teslaformer electromagnetic stimulation.',
  },
  'reconstructive-surgery': {
    title: 'Reconstructive Surgery',
    summary:
      'Skin-cancer nasal and ear reconstruction including original MNT and PHAT flaps, post-oncologic breast care, and hand surgery.',
  },
}

export default function TreatmentsPage() {
  return (
    <div className="w-full flex flex-col bg-[#F4F0E8] text-[#222522]">
      <section className="bg-[#F4F0E8] text-[#222522] py-16 md:py-24 border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#77766F]">
            <Link href="/" className="hover:text-[#A58C6A] transition-colors">
              Home
            </Link>
            <ChevronRight size={12} />
            <span className="text-[#222522] font-semibold">Treatments</span>
          </nav>

          <div className="space-y-3 max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
              Clinical Directory &bull; Dubai &amp; Paris
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#222522] tracking-tight">
              Aesthetic, Plastic &amp; Reconstructive Treatments
            </h1>
            <p className="text-sm sm:text-base text-[#77766F] leading-relaxed font-light">
              Select a clinical category below to read anatomical context, procedural overviews, and practical considerations for surgical and non-surgical treatments offered by Dr. Matt Stefanelli.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {treatmentsData.map((category) => {
              const display = CATEGORY_DISPLAY_NAMES[category.slug]
              const image = TREATMENT_CATEGORY_IMAGES[category.slug] || TREATMENT_CATEGORY_IMAGES['face-surgery']
              const categoryHref = `/treatments/${category.slug}`

              return (
                <Link
                  key={category.slug}
                  href={categoryHref}
                  className="group block bg-[#F4F0E8] border border-[#D9D0C3] rounded-sm overflow-hidden hover:border-[#A58C6A] transition-all shadow-subtle flex flex-col justify-between"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#FAF8F5]">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 600px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/60 via-transparent to-transparent opacity-35 group-hover:opacity-20 transition-opacity" />
                    <div className="absolute top-3 right-3">
                      <span className="text-[10px] font-mono uppercase tracking-wider font-semibold px-2.5 py-1 rounded-sm bg-white/95 text-[#222522] border border-[#D9D0C3] shadow-sm backdrop-blur-sm">
                        {category.procedures.length}{' '}
                        {category.procedures.length === 1 ? 'Procedure' : 'Procedures'}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-[#A58C6A] font-semibold">
                        {category.nameFr}
                      </p>
                      <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#222522] group-hover:text-[#A58C6A] transition-colors">
                        {display ? display.title : category.name}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed font-light">
                        {display ? display.summary : category.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#D9D0C3]/60 flex items-center justify-between">
                      <span className="text-xs font-mono font-semibold tracking-wider uppercase text-[#222522] group-hover:text-[#A58C6A] transition-colors flex items-center gap-1.5">
                        <span>Explore Treatments</span>
                        <ArrowRight
                          size={13}
                          className="transform group-hover:translate-x-1 transition-transform"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-[#F4F0E8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
              FMC Medical Center &bull; Dubai
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#222522]">
              Individual Surgical &amp; Medical Evaluation
            </h2>
            <p className="text-xs sm:text-sm text-[#77766F] max-w-xl mx-auto leading-relaxed font-light">
              Procedural suitability cannot be determined from general website descriptions alone. In-person consultations in Dubai and virtual assessments for international patients review your individual anatomy and medical history directly with Dr. Matt Stefanelli.
            </p>
          </div>

          <div>
            <Link
              href="/book-consultation"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-[#222522] hover:bg-[#A58C6A] text-[#F4F0E8] text-xs font-semibold uppercase tracking-wider font-mono transition-colors shadow-subtle"
            >
              <span>Request a Consultation</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
