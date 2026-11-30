'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  Scissors,
  ShieldCheck,
  Layers,
  Heart,
  Sparkles,
  Building2,
  ArrowRight,
  Clock,
  Stethoscope,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { TREATMENT_CATEGORY_IMAGES, SITE_IMAGES } from '@/lib/images'
import treatmentsData from '@/data/treatments.json'

const CATEGORY_TABS = [
  { id: 'face-surgery', label: 'Face & Neck', icon: Scissors, count: 7 },
  { id: 'body-contouring', label: 'Body & HD Lipo', icon: ShieldCheck, count: 13 },
  { id: 'buttock-surgery', label: 'Buttock & Hips', icon: Layers, count: 10 },
  { id: 'breast-surgery', label: 'Breast Surgery', icon: Heart, count: 10 },
  { id: 'non-surgical-facial', label: 'Non-Surgical Facial', icon: Sparkles, count: 7 },
  { id: 'female-intimate-surgery', label: 'Intimate Aesthetics', icon: Building2, count: 7 },
]

export const HomeTreatmentsExplorer: React.FC = () => {
  const [activeCategoryId, setActiveCategoryId] = useState('face-surgery')

  const activeCategory = treatmentsData.find((c) => c.slug === activeCategoryId) || treatmentsData[0]
  const categoryImage = TREATMENT_CATEGORY_IMAGES[activeCategory.slug] || SITE_IMAGES.homeHero

  // Select key primary procedures to showcase in the interactive grid
  const displayedProcedures = activeCategory.procedures.slice(0, 4)

  return (
    <div className="space-y-12">
      {/* 1. Interactive Anatomical Specialty Tabs */}
      <div className="flex items-center justify-start md:justify-center overflow-x-auto no-scrollbar pb-2">
        <div className="inline-flex p-1.5 bg-white border border-[#D9D0C3] rounded-sm shadow-subtle gap-1.5 min-w-max">
          {CATEGORY_TABS.map((tab) => {
            const Icon = tab.icon
            const isSelected = activeCategoryId === tab.id

            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategoryId(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-sm text-xs font-semibold tracking-wider uppercase transition-all select-none ${
                  isSelected
                    ? 'bg-[#222522] text-[#F4F0E8] shadow-sm'
                    : 'text-[#222522] hover:bg-[#FAF8F5] hover:text-[#A58C6A]'
                }`}
              >
                <Icon size={14} className={isSelected ? 'text-[#A58C6A]' : 'text-[#77766F]'} />
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                    isSelected ? 'bg-white/20 text-[#F4F0E8]' : 'bg-[#FAF8F5] text-[#77766F] border border-[#D9D0C3]'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* 2. Active Department Header Card */}
      <div className="bg-white border border-[#D9D0C3] rounded-sm p-6 sm:p-8 shadow-subtle grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        <div className="relative aspect-[16/9] lg:aspect-[4/3] rounded-sm overflow-hidden border border-[#D9D0C3] lg:col-span-4 bg-[#FAF8F5] shadow-subtle group">
          <Image
            src={categoryImage.src}
            alt={categoryImage.alt}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 350px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/85 via-transparent to-transparent" />
          <div className="absolute bottom-3 left-3 right-3 text-white">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#F4F0E8] bg-[#222522]/90 px-2 py-0.5 rounded-sm border border-[#D9D0C3]/30">
              Department Profile
            </span>
            <p className="text-sm font-serif font-medium mt-1 text-[#F4F0E8]">
              {activeCategory.name} &bull; Dr. Stefanelli
            </p>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-[#A58C6A]">
                {activeCategory.nameFr}
              </span>
              <span className="text-xs text-[#77766F] font-mono">&bull;</span>
              <span className="text-xs text-[#77766F] font-mono">
                {activeCategory.procedures.length} Documented Procedures
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif font-normal text-[#222522]">
              {activeCategory.name}
            </h3>
            {activeCategory.tagline && (
              <p className="text-sm font-serif italic text-[#A58C6A]">
                &ldquo;{activeCategory.tagline}&rdquo;
              </p>
            )}
            <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed font-light pt-1">
              {activeCategory.description}
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              href={`/treatments/${activeCategory.slug}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#222522] hover:text-[#A58C6A] uppercase tracking-wider font-mono border-b border-[#222522] hover:border-[#A58C6A] pb-0.5 transition-colors"
            >
              <span>Explore All {activeCategory.procedures.length} Procedures in {activeCategory.name}</span>
              <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </div>

      {/* 3. Direct Procedures Showcase Grid — 1-Click Access straight to the Treatment */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#D9D0C3] pb-3">
          <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#222522]">
            Featured Procedures &mdash; Click Any to View Full Clinical Guide
          </p>
          <span className="text-xs text-[#77766F] font-mono hidden sm:inline">
            Direct procedure specifications &amp; FAQs
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {displayedProcedures.map((proc, idx) => {
            const procedureHref = `/treatments/${activeCategory.slug}/${proc.slug}`

            return (
              <div
                key={proc.id}
                className="bg-white border border-[#D9D0C3] p-6 sm:p-7 rounded-sm shadow-subtle hover:border-[#A58C6A] transition-all flex flex-col justify-between group space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-[#A58C6A] uppercase font-semibold">
                        Procedure 0{idx + 1}
                      </span>
                      <h4 className="font-serif font-normal text-xl sm:text-2xl text-[#222522] group-hover:text-[#A58C6A] transition-colors leading-tight">
                        <Link href={procedureHref} className="hover:underline">
                          {proc.title}
                        </Link>
                      </h4>
                      {proc.titleFr && (
                        <p className="text-xs text-[#77766F] font-serif italic">
                          French: {proc.titleFr}
                        </p>
                      )}
                    </div>

                    <Link
                      href={procedureHref}
                      className="w-8 h-8 rounded-full bg-[#FAF8F5] border border-[#D9D0C3] flex items-center justify-center text-[#222522] group-hover:bg-[#222522] group-hover:text-[#F4F0E8] transition-colors shrink-0 mt-1"
                      aria-label={`Open ${proc.title}`}
                    >
                      <ArrowRight size={14} />
                    </Link>
                  </div>

                  <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed font-light line-clamp-3">
                    {proc.overview}
                  </p>

                  {/* Clinical Specifications Strip */}
                  <div className="bg-[#FAF8F5] p-3 rounded-sm border border-[#D9D0C3]/60 space-y-1 text-xs">
                    <div className="flex items-start gap-1.5 text-[11px] text-[#222522]">
                      <Stethoscope size={13} className="text-[#A58C6A] shrink-0 mt-0.5" />
                      <span className="font-medium text-[#222522]">Addresses:</span>
                      <span className="text-[#77766F] truncate">{proc.addresses}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-[#222522]">
                      <Clock size={13} className="text-[#A58C6A] shrink-0" />
                      <span className="font-medium text-[#222522]">Recovery:</span>
                      <span className="text-[#77766F] truncate">{proc.recovery}</span>
                    </div>
                  </div>
                </div>

                {/* Direct Action Buttons: Never an intermediary page */}
                <div className="pt-3 border-t border-[#D9D0C3]/60 flex flex-col sm:flex-row items-center gap-3">
                  <Link
                    href={procedureHref}
                    className="w-full sm:flex-1 py-2.5 px-3 rounded-sm bg-[#222522] hover:bg-[#A58C6A] text-[#F4F0E8] text-xs font-semibold text-center uppercase tracking-wider font-mono transition-colors shadow-subtle flex items-center justify-center gap-1.5"
                  >
                    <span>Procedure Guide &amp; FAQs</span>
                    <ArrowRight size={13} />
                  </Link>

                  <Link
                    href={`/book-consultation?treatment=${encodeURIComponent(proc.title)}`}
                    className="w-full sm:w-auto py-2.5 px-3.5 rounded-sm bg-white hover:bg-[#FAF8F5] text-[#222522] border border-[#D9D0C3] hover:border-[#A58C6A] text-xs font-semibold text-center uppercase tracking-wider font-mono transition-colors"
                  >
                    <span>Book</span>
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* 4. Complete Anatomical Directory by Domain — Direct Procedure Links on Every Card */}
      <div className="space-y-6 pt-6">
        <div className="border-b border-[#D9D0C3] pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h3 className="text-xl sm:text-2xl font-serif font-normal text-[#222522]">
            Comprehensive Clinical Repertoire by Specialty
          </h3>
          <Link
            href="/treatments"
            className="text-xs font-mono font-semibold text-[#A58C6A] hover:text-[#222522] flex items-center gap-1 uppercase tracking-wider"
          >
            <span>View All 48 Procedures Alphabetically</span>
            <ArrowRight size={12} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Domain 1: Face & Neck */}
          <div className="bg-white border border-[#D9D0C3] p-6 rounded-sm shadow-subtle space-y-4 hover:border-[#A58C6A] transition-colors flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[#D9D0C3] pb-2.5">
                <div>
                  <span className="text-[10px] font-mono text-[#A58C6A] uppercase font-bold">Specialty 01</span>
                  <h4 className="font-serif font-normal text-xl text-[#222522]">Face &amp; Neck Surgery</h4>
                </div>
                <Scissors size={18} className="text-[#A58C6A]" />
              </div>

              <p className="text-xs text-[#77766F] font-light">
                Deep plane repositioning restoring youthful facial coordinates without skin tension.
              </p>

              <div className="space-y-1.5 pt-1">
                {[
                  { name: 'Deep Plane & SMAS Facelift', href: '/treatments/face-surgery/facelift-dubai' },
                  { name: 'Neck Lift & Platysmaplasty', href: '/treatments/face-surgery/neck-lift-dubai' },
                  { name: 'Blepharoplasty (Eyelids)', href: '/treatments/face-surgery/blepharoplasty-dubai' },
                  { name: 'Ear Surgery / Otoplasty', href: '/treatments/face-surgery/otoplasty-dubai' },
                  { name: 'Chin & Cheek Implants', href: '/treatments/face-surgery/chin-implants-dubai' },
                ].map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.href}
                    className="text-xs text-[#222522] hover:text-[#A58C6A] flex items-center justify-between py-1 group/proc transition-colors"
                  >
                    <span className="group-hover/proc:underline">{item.name}</span>
                    <ArrowRight size={11} className="text-[#A58C6A] opacity-0 group-hover/proc:opacity-100 transition-opacity" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#D9D0C3]">
              <Link
                href="/treatments/face-surgery"
                className="text-[11px] font-mono font-semibold text-[#A58C6A] hover:text-[#222522] flex items-center justify-between uppercase tracking-wider"
              >
                <span>Department Overview (7 Procedures)</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>

          {/* Domain 2: Body Contouring & HD Lipo */}
          <div className="bg-white border border-[#D9D0C3] p-6 rounded-sm shadow-subtle space-y-4 hover:border-[#A58C6A] transition-colors flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[#D9D0C3] pb-2.5">
                <div>
                  <span className="text-[10px] font-mono text-[#A58C6A] uppercase font-bold">Specialty 02</span>
                  <h4 className="font-serif font-normal text-xl text-[#222522]">Body Contouring &amp; HD Lipo</h4>
                </div>
                <ShieldCheck size={18} className="text-[#A58C6A]" />
              </div>

              <p className="text-xs text-[#77766F] font-light">
                Total Definer certified dynamic definition liposculpture and core abdominoplasty.
              </p>

              <div className="space-y-1.5 pt-1">
                {[
                  { name: 'High-Definition (HD) Liposculpture', href: '/treatments/body-contouring/high-definition-liposculpture-dubai' },
                  { name: 'VASER Ultrasound Liposuction', href: '/treatments/body-contouring/liposuction-dubai' },
                  { name: 'Tummy Tuck (Abdominoplasty)', href: '/treatments/body-contouring/tummy-tuck-abdominoplasty-dubai' },
                  { name: 'Mommy Makeover Protocol', href: '/treatments/body-contouring/mommy-makeover-dubai' },
                  { name: 'Arm Lift (Brachioplasty)', href: '/treatments/body-contouring/arm-lift-brachioplasty-dubai' },
                ].map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.href}
                    className="text-xs text-[#222522] hover:text-[#A58C6A] flex items-center justify-between py-1 group/proc transition-colors"
                  >
                    <span className="group-hover/proc:underline">{item.name}</span>
                    <ArrowRight size={11} className="text-[#A58C6A] opacity-0 group-hover/proc:opacity-100 transition-opacity" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#D9D0C3]">
              <Link
                href="/treatments/body-contouring"
                className="text-[11px] font-mono font-semibold text-[#A58C6A] hover:text-[#222522] flex items-center justify-between uppercase tracking-wider"
              >
                <span>Department Overview (13 Procedures)</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>

          {/* Domain 3: Buttock Reshaping & Hips */}
          <div className="bg-white border border-[#D9D0C3] p-6 rounded-sm shadow-subtle space-y-4 hover:border-[#A58C6A] transition-colors flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[#D9D0C3] pb-2.5">
                <div>
                  <span className="text-[10px] font-mono text-[#A58C6A] uppercase font-bold">Specialty 03</span>
                  <h4 className="font-serif font-normal text-xl text-[#222522]">Buttock &amp; Hip Reshaping</h4>
                </div>
                <Layers size={18} className="text-[#A58C6A]" />
              </div>

              <p className="text-xs text-[#77766F] font-light">
                Original #FrenchButtReshaping, ultrasound-guided BBL, and gluteal implants.
              </p>

              <div className="space-y-1.5 pt-1">
                {[
                  { name: '#FrenchButtReshaping Protocol', href: '/treatments/buttock-surgery/french-butt-reshaping-dubai' },
                  { name: 'Brazilian Butt Lift (BBL Guided)', href: '/treatments/buttock-surgery/brazilian-butt-lift-bbl-dubai' },
                  { name: 'Intramuscular Buttock Implants', href: '/treatments/buttock-surgery/intramuscular-buttock-implants-dubai' },
                  { name: 'Biconvex Buttock Implants', href: '/treatments/buttock-surgery/biconvex-buttock-implants-dubai' },
                  { name: 'Hip-Dip Correction via Fat', href: '/treatments/body-fillers-contouring/hip-dip-correction-fat-transfer-dubai' },
                ].map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.href}
                    className="text-xs text-[#222522] hover:text-[#A58C6A] flex items-center justify-between py-1 group/proc transition-colors"
                  >
                    <span className="group-hover/proc:underline">{item.name}</span>
                    <ArrowRight size={11} className="text-[#A58C6A] opacity-0 group-hover/proc:opacity-100 transition-opacity" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#D9D0C3]">
              <Link
                href="/treatments/buttock-surgery"
                className="text-[11px] font-mono font-semibold text-[#A58C6A] hover:text-[#222522] flex items-center justify-between uppercase tracking-wider"
              >
                <span>Department Overview (10 Procedures)</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>

          {/* Domain 4: Breast Surgery */}
          <div className="bg-white border border-[#D9D0C3] p-6 rounded-sm shadow-subtle space-y-4 hover:border-[#A58C6A] transition-colors flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[#D9D0C3] pb-2.5">
                <div>
                  <span className="text-[10px] font-mono text-[#A58C6A] uppercase font-bold">Specialty 04</span>
                  <h4 className="font-serif font-normal text-xl text-[#222522]">Breast Surgery &amp; Explant</h4>
                </div>
                <Heart size={18} className="text-[#A58C6A]" />
              </div>

              <p className="text-xs text-[#77766F] font-light">
                Subfascial &amp; dual plane breast augmentation, mastopexy, and en-bloc explantation.
              </p>

              <div className="space-y-1.5 pt-1">
                {[
                  { name: 'Breast Augmentation with Implants', href: '/treatments/breast-surgery/breast-augmentation-implants-dubai' },
                  { name: 'Breast Lift / Mastopexy', href: '/treatments/breast-surgery/breast-lift-mastopexy-dubai' },
                  { name: 'Augmentation-Mastopexy (Dual Plane)', href: '/treatments/breast-surgery/augmentation-mastopexy-dubai' },
                  { name: 'Gynecomastia Surgery (Male)', href: '/treatments/breast-surgery/gynecomastia-surgery-dubai' },
                  { name: 'Breast Implant Removal (Explant)', href: '/treatments/breast-surgery/breast-implant-removal-explant-dubai' },
                ].map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.href}
                    className="text-xs text-[#222522] hover:text-[#A58C6A] flex items-center justify-between py-1 group/proc transition-colors"
                  >
                    <span className="group-hover/proc:underline">{item.name}</span>
                    <ArrowRight size={11} className="text-[#A58C6A] opacity-0 group-hover/proc:opacity-100 transition-opacity" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#D9D0C3]">
              <Link
                href="/treatments/breast-surgery"
                className="text-[11px] font-mono font-semibold text-[#A58C6A] hover:text-[#222522] flex items-center justify-between uppercase tracking-wider"
              >
                <span>Department Overview (10 Procedures)</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>

          {/* Domain 5: Non-Surgical Facial Aesthetics */}
          <div className="bg-white border border-[#D9D0C3] p-6 rounded-sm shadow-subtle space-y-4 hover:border-[#A58C6A] transition-colors flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[#D9D0C3] pb-2.5">
                <div>
                  <span className="text-[10px] font-mono text-[#A58C6A] uppercase font-bold">Specialty 05</span>
                  <h4 className="font-serif font-normal text-xl text-[#222522]">Non-Surgical Aesthetics</h4>
                </div>
                <Sparkles size={18} className="text-[#A58C6A]" />
              </div>

              <p className="text-xs text-[#77766F] font-light">
                Ultrasound-guided dermal fillers, Aptos &amp; PDO threads, and regenerative bio-remodeling.
              </p>

              <div className="space-y-1.5 pt-1">
                {[
                  { name: 'Dermal Fillers (Ultrasound-Guided)', href: '/treatments/non-surgical-facial/dermal-fillers-dubai' },
                  { name: 'Botox & Neuromodulator Injections', href: '/treatments/non-surgical-facial/botox-dubai' },
                  { name: 'PDO & Aptos Thread Tissue Lift', href: '/treatments/non-surgical-facial/pdo-threads-dubai' },
                  { name: 'Lip Augmentation & Contour', href: '/treatments/non-surgical-facial/lip-augmentation-dubai' },
                  { name: 'PRP Regenerative Therapy', href: '/treatments/non-surgical-facial/prp-treatments-dubai' },
                ].map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.href}
                    className="text-xs text-[#222522] hover:text-[#A58C6A] flex items-center justify-between py-1 group/proc transition-colors"
                  >
                    <span className="group-hover/proc:underline">{item.name}</span>
                    <ArrowRight size={11} className="text-[#A58C6A] opacity-0 group-hover/proc:opacity-100 transition-opacity" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#D9D0C3]">
              <Link
                href="/treatments/non-surgical-facial"
                className="text-[11px] font-mono font-semibold text-[#A58C6A] hover:text-[#222522] flex items-center justify-between uppercase tracking-wider"
              >
                <span>Department Overview (7 Procedures)</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>

          {/* Domain 6: Intimate Surgery (ISGAPS) */}
          <div className="bg-white border border-[#D9D0C3] p-6 rounded-sm shadow-subtle space-y-4 hover:border-[#A58C6A] transition-colors flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[#D9D0C3] pb-2.5">
                <div>
                  <span className="text-[10px] font-mono text-[#A58C6A] uppercase font-bold">Specialty 06</span>
                  <h4 className="font-serif font-normal text-xl text-[#222522]">Intimate Rejuvenation</h4>
                </div>
                <Building2 size={18} className="text-[#A58C6A]" />
              </div>

              <p className="text-xs text-[#77766F] font-light">
                ISGAPS President leadership in functional and aesthetic female and male genital care.
              </p>

              <div className="space-y-1.5 pt-1">
                {[
                  { name: 'Labiaplasty (ISGAPS Protocol)', href: '/treatments/female-intimate-surgery/labiaplasty-dubai' },
                  { name: 'Clitoral Hood Reduction', href: '/treatments/female-intimate-surgery/clitoral-hood-reduction-dubai' },
                  { name: 'Female Genital Aesthetic Medicine', href: '/treatments/female-intimate-surgery/female-genital-aesthetic-medicine-and-surgery-dubai' },
                  { name: 'Male Genital Aesthetic Procedures', href: '/treatments/male-intimate-surgery/male-genital-aesthetic-procedures-dubai' },
                  { name: 'Genital Functional Reconstruction', href: '/treatments/female-intimate-surgery/genital-reconstruction-dubai' },
                ].map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.href}
                    className="text-xs text-[#222522] hover:text-[#A58C6A] flex items-center justify-between py-1 group/proc transition-colors"
                  >
                    <span className="group-hover/proc:underline">{item.name}</span>
                    <ArrowRight size={11} className="text-[#A58C6A] opacity-0 group-hover/proc:opacity-100 transition-opacity" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#D9D0C3]">
              <Link
                href="/treatments/female-intimate-surgery"
                className="text-[11px] font-mono font-semibold text-[#A58C6A] hover:text-[#222522] flex items-center justify-between uppercase tracking-wider"
              >
                <span>Department Overview (7 Procedures)</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
