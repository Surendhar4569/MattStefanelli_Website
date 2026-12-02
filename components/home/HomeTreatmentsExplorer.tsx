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
} from 'lucide-react'
import { TREATMENT_CATEGORY_IMAGES, SITE_IMAGES } from '@/lib/images'
import treatmentsData from '@/data/treatments.json'

const CATEGORY_TABS = [
  { id: 'face-surgery', label: 'Face Surgery', icon: Scissors, count: 7 },
  { id: 'body-contouring', label: 'Body Contouring', icon: ShieldCheck, count: 13 },
  { id: 'buttock-surgery', label: 'Buttock Reshaping', icon: Layers, count: 7 },
  { id: 'breast-surgery', label: 'Breast Surgery', icon: Heart, count: 10 },
  { id: 'non-surgical-facial', label: 'Non-Surgical Face', icon: Sparkles, count: 7 },
  { id: 'female-intimate-surgery', label: 'Female Intimate', icon: Building2, count: 6 },
]

export const HomeTreatmentsExplorer: React.FC = () => {
  const [activeCategoryId, setActiveCategoryId] = useState('face-surgery')

  const activeCategory = treatmentsData.find((c) => c.slug === activeCategoryId) || treatmentsData[0]
  const categoryImage = TREATMENT_CATEGORY_IMAGES[activeCategory.slug] || SITE_IMAGES.consultationSuite
  const displayedProcedures = activeCategory.procedures.slice(0, 4)

  return (
    <div className="space-y-12">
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
              Clinical Category
            </span>
            <p className="text-sm font-serif font-medium mt-1 text-[#F4F0E8]">
              {activeCategory.name}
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
                {activeCategory.procedures.length} Procedures
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif font-normal text-[#222522]">
              {activeCategory.name}
            </h3>
            <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed font-light pt-1">
              {activeCategory.description}
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              href={`/treatments/${activeCategory.slug}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#222522] hover:text-[#A58C6A] uppercase tracking-wider font-mono border-b border-[#222522] hover:border-[#A58C6A] pb-0.5 transition-colors"
            >
              <span>Read {activeCategory.name} Guide ({activeCategory.procedures.length} Procedures)</span>
              <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {displayedProcedures.map((proc, idx) => (
          <Link
            key={proc.id}
            href={`/treatments/${activeCategory.slug}/${proc.slug}`}
            className="bg-white border border-[#D9D0C3] p-6 sm:p-7 rounded-sm shadow-subtle hover:border-[#A58C6A] transition-all flex flex-col justify-between group space-y-4"
          >
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-[#A58C6A] uppercase font-semibold">
                    0{idx + 1}
                  </span>
                  <h4 className="font-serif font-medium text-xl sm:text-2xl text-[#222522] group-hover:text-[#A58C6A] transition-colors leading-tight">
                    {proc.title}
                  </h4>
                  {proc.titleFr && (
                    <p className="text-xs text-[#77766F] font-serif italic">
                      {proc.titleFr}
                    </p>
                  )}
                </div>

                <div className="w-8 h-8 rounded-full bg-[#FAF8F5] border border-[#D9D0C3] flex items-center justify-center text-[#222522] group-hover:bg-[#222522] group-hover:text-[#F4F0E8] transition-colors shrink-0 mt-1">
                  <ArrowRight size={14} />
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed font-light line-clamp-3">
                {proc.overview}
              </p>
            </div>

            <div className="pt-3 border-t border-[#D9D0C3]/60 flex items-center justify-between text-xs font-mono font-semibold text-[#222522] group-hover:text-[#A58C6A] uppercase tracking-wider">
              <span>View Treatment</span>
              <ArrowRight size={12} className="transform group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
