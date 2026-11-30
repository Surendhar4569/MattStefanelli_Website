'use client'

import React, { useState } from 'react'
import { X, ArrowRight } from 'lucide-react'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import { buildWhatsAppUrl } from '@/lib/whatsapp'

export const WhatsAppFloatingCTA: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="fixed bottom-20 lg:bottom-6 right-3 sm:right-6 z-40">
      {/* Floating Action Modal */}
      {isOpen && (
        <div className="mb-2 sm:mb-3 w-[calc(100vw-1.5rem)] sm:w-80 max-w-sm bg-white rounded-lg shadow-2xl border border-[#E7EEEE] p-4 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="flex justify-between items-start pb-3 border-b border-[#E7EEEE]">
            <div>
              <p className="text-sm font-bold text-[#153C46]">Dr. Matt Stefanelli Concierge</p>
              <p className="text-xs text-emerald-600 flex items-center gap-1 font-medium">
                <span className="w-2 h-2 rounded-full bg-[#25D366] inline-block animate-ping"></span>
                Dubai Clinic Available
              </p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[#71818A] hover:text-[#153C46] p-1 -mr-1"
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>

          <p className="text-xs text-[#71818A] my-3 leading-relaxed">
            Connect directly with our medical concierge team to enquire about consultations,
            surgical procedures, or travel arrangements in Dubai.
          </p>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white py-2.5 px-4 rounded text-xs font-semibold uppercase tracking-wider transition-colors shadow-md min-h-[44px]"
          >
            <WhatsAppIcon size={16} color="white" />
            <span>Start WhatsApp Chat</span>
            <ArrowRight size={14} />
          </a>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-emerald-300 relative group"
        aria-label="Contact on WhatsApp"
      >
        <WhatsAppIcon size={26} className="sm:hidden" color="white" />
        <WhatsAppIcon size={30} className="hidden sm:block" color="white" />
        <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-white animate-pulse"></span>
      </button>
    </div>
  )
}
