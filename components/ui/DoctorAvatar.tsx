import React from 'react'

interface DoctorAvatarProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  className?: string
  showBadge?: boolean
  initialsFallback?: boolean
}

const sizeMap = {
  sm: 'w-10 h-10',
  md: 'w-16 h-16',
  lg: 'w-24 h-24',
  xl: 'w-36 h-36',
  '2xl': 'w-44 h-44',
}

export function DoctorAvatar({
  size = 'xl',
  className = '',
  showBadge = true,
}: DoctorAvatarProps) {
  const sizeClasses = sizeMap[size] || sizeMap.xl

  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${sizeClasses} ${className}`}>
      {/* Outer Glow / Halo Ring */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#222522]/10 via-[#A58C6A]/20 to-[#D9D0C3]/50 animate-pulse-slow" />

      {/* Main Avatar Canvas */}
      <div className="relative w-full h-full rounded-full overflow-hidden bg-gradient-to-b from-[#FAF8F5] via-[#F4F0E8] to-[#EAE4DC] border-2 border-[#A58C6A]/40 shadow-subtle flex items-center justify-center">
        {/* Crisp Medical Surgeon SVG Illustration */}
        <svg
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full text-[#222522] drop-shadow-sm"
          aria-label="Dr. Matt Stefanelli - Specialist Plastic Surgeon Avatar"
          role="img"
        >
          {/* Subtle Anatomical / Geometric Background Aura */}
          <circle cx="100" cy="100" r="96" fill="#F4F0E8" />
          <circle cx="100" cy="100" r="88" stroke="#D9D0C3" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="100" cy="65" r="48" fill="#EAE4DC" opacity="0.6" />

          {/* Shoulders & Doctor Coat / Body */}
          {/* Base Torso */}
          <path
            d="M20 200 C20 152 50 134 78 128 L100 148 L122 128 C150 134 180 152 180 200 Z"
            fill="#222522"
          />

          {/* White Consultation Lab Coat Lapels */}
          <path
            d="M20 200 C22 165 42 142 66 132 L88 160 L78 200 Z"
            fill="#FFFFFF"
            stroke="#D9D0C3"
            strokeWidth="1.5"
          />
          <path
            d="M180 200 C178 165 158 142 134 132 L112 160 L122 200 Z"
            fill="#FFFFFF"
            stroke="#D9D0C3"
            strokeWidth="1.5"
          />

          {/* Medical Scrub Inner V-Neck (Muted Bronze #A58C6A) */}
          <path
            d="M85 130 L100 156 L115 130 Z"
            fill="#A58C6A"
          />

          {/* Clinical Stethoscope */}
          {/* Tubing around neck */}
          <path
            d="M74 132 C74 148 80 168 92 172 C96 173 100 170 100 166 L100 162"
            stroke="#222522"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M126 132 C126 148 120 168 108 172 C104 173 100 170 100 166"
            stroke="#222522"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Chestpiece Bell */}
          <circle cx="92" cy="180" r="7" fill="#A58C6A" stroke="#222522" strokeWidth="2" />
          <circle cx="92" cy="180" r="3.5" fill="#FFFFFF" />

          {/* Doctor Neck & Chin */}
          <path
            d="M84 100 V126 C84 135 116 135 116 126 V100 Z"
            fill="#EAE4DC"
          />
          {/* Subtle Neck shadow */}
          <path
            d="M84 116 C92 124 108 124 116 116 V126 C116 135 84 135 84 126 Z"
            fill="#D9D0C3"
          />

          {/* Doctor Head / Profile Contour */}
          <ellipse cx="100" cy="80" rx="33" ry="40" fill="#F4F0E8" stroke="#222522" strokeWidth="2" />

          {/* Professional Groomed Hair / Silhouette */}
          <path
            d="M68 76 C66 52 82 42 100 42 C120 42 134 52 132 76 C130 60 120 48 100 48 C80 48 70 60 68 76 Z"
            fill="#222522"
          />
          <path
            d="M69 76 C68 62 78 50 100 48 C122 50 131 62 131 76 C131 82 128 80 126 74 C120 62 112 56 100 56 C88 56 80 62 74 74 C72 80 69 82 69 76 Z"
            fill="#333733"
          />

          {/* Refined Doctor Glasses / Aesthetic Specialist Eyewear */}
          <rect x="76" y="74" width="18" height="13" rx="3" stroke="#222522" strokeWidth="2" fill="#FFFFFF" fillOpacity="0.5" />
          <rect x="106" y="74" width="18" height="13" rx="3" stroke="#222522" strokeWidth="2" fill="#FFFFFF" fillOpacity="0.5" />
          <line x1="94" y1="79" x2="106" y2="79" stroke="#222522" strokeWidth="2" />
          <line x1="72" y1="78" x2="76" y2="78" stroke="#222522" strokeWidth="2" />
          <line x1="124" y1="78" x2="128" y2="78" stroke="#222522" strokeWidth="2" />

          {/* Eyes behind lenses */}
          <circle cx="85" cy="80" r="2" fill="#222522" />
          <circle cx="115" cy="80" r="2" fill="#222522" />

          {/* Subtle smile / Professional Confidence */}
          <path
            d="M93 100 Q100 105 107 100"
            stroke="#222522"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>

      {/* Verified Medical Specialist Badge (Bottom Right) */}
      {showBadge && (
        <div
          className="absolute -bottom-1 -right-1 bg-[#222522] text-white p-1.5 rounded-full border-2 border-white shadow-md flex items-center justify-center"
          title="Verified Specialist Plastic Surgeon (DHA Licensed & French Board Certified)"
        >
          <svg className="w-3.5 h-3.5 text-[#A58C6A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
      )}
    </div>
  )
}
