import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { WhatsAppFloatingCTA } from '@/components/common/WhatsAppFloatingCTA'
import { generateDoctorSchema } from '@/lib/seo'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#222522',
}

export const metadata: Metadata = {
  title: 'Dr. Matt Stefanelli, MD, MBA, FEBOPRAS | Plastic Surgeon Dubai',
  description:
    'French and European Board-Certified Plastic, Reconstructive and Aesthetic Surgeon & Anatomist based in Dubai. Scientific Director of iClass Anatomy. Specializing in Facelift, French Butt Reshaping, High-Definition Liposculpture (Total Definer), and Breast Surgery.',
  keywords: [
    'Plastic Surgeon Dubai',
    'French plastic surgeon Dubai',
    'Dr Matt Stefanelli',
    'Matthieu Beustes-Stefanelli',
    'FEBOPRAS Dubai',
    'Facelift Dubai',
    'French Butt Reshaping',
    'BBL Dubai',
    'High-definition liposuction Dubai',
    'Total Definer Dubai',
    'iClass Anatomy',
    'FMC Medical Center Dubai'
  ],
  authors: [{ name: 'Dr. Matt Stefanelli, MD, MBA, FEBOPRAS' }],
  openGraph: {
    title: 'Dr. Matt Stefanelli | French Plastic & Aesthetic Surgeon in Dubai',
    description:
      'European Board-Certified Plastic Surgeon and Anatomist. Discover the French Touch in Dubai: natural facial rejuvenation, precision body contouring, and advanced reconstructive surgery.',
    url: 'https://drmattstefanelli.com',
    siteName: 'Dr. Matt Stefanelli',
    locale: 'en_AE',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://drmattstefanelli.com',
    languages: {
      'en-AE': 'https://drmattstefanelli.com',
      'fr-FR': 'https://drmattstefanelli.com?lang=fr',
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const doctorJsonLd = generateDoctorSchema()

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,600&family=Manrope:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(doctorJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-charcoal overflow-x-hidden">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <WhatsAppFloatingCTA />
      </body>
    </html>
  )
}
