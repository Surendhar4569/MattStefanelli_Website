/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          ...(process.env.NODE_ENV === 'production'
            ? [{ key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' }]
            : []),
        ],
      },
    ]
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'pubmed.ncbi.nlm.nih.gov',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/treatments/breast-surgery/breast-augmentation-dubai',
        destination: '/treatments/breast-surgery/breast-augmentation-implants-dubai',
        permanent: true,
      },
      {
        source: '/treatments/breast-surgery/implant-removal-explant-dubai',
        destination: '/treatments/breast-surgery/breast-implant-removal-explant-dubai',
        permanent: true,
      },
      {
        source: '/treatments/buttock-surgery/french-butt-reshaping-bbl-dubai',
        destination: '/treatments/buttock-surgery/french-butt-reshaping-dubai',
        permanent: true,
      },
      {
        source: '/treatments/body-contouring/dynamic-hd-liposculpture-dubai',
        destination: '/treatments/body-contouring/high-definition-liposculpture-dubai',
        permanent: true,
      },
      {
        source: '/treatments/body-contouring/abdominoplasty-tummy-tuck-dubai',
        destination: '/treatments/body-contouring/tummy-tuck-abdominoplasty-dubai',
        permanent: true,
      },
      {
        source: '/treatments/non-surgical-facial/dermal-fillers-ultrasound-dubai',
        destination: '/treatments/non-surgical-facial/dermal-fillers-dubai',
        permanent: true,
      },
      {
        source: '/treatments/non-surgical-facial/botox-neuromodulators-dubai',
        destination: '/treatments/non-surgical-facial/botox-dubai',
        permanent: true,
      },
      {
        source: '/treatments/non-surgical-facial/aptos-threads-dubai',
        destination: '/treatments/non-surgical-facial/pdo-threads-dubai',
        permanent: true,
      },
      {
        source: '/treatments/female-intimate-surgery/intimate-hyaluronic-acid-fillers-dubai',
        destination: '/treatments/female-intimate-surgery/female-genital-aesthetic-medicine-and-surgery-dubai',
        permanent: true,
      },
      {
        source: '/treatments/female-intimate-surgery/vaginoplasty-dubai',
        destination: '/treatments/female-intimate-surgery/genital-rejuvenation-dubai',
        permanent: true,
      },
      {
        source: '/treatments/reconstructive-surgery/mnt-flap-dubai',
        destination: '/treatments/reconstructive-surgery/mnt-flap-reconstruction-dubai',
        permanent: true,
      },
      {
        source: '/treatments/reconstructive-surgery/phat-flap-dubai',
        destination: '/treatments/reconstructive-surgery/phat-flap-reconstruction-dubai',
        permanent: true,
      },
      {
        source: '/treatments/reconstructive-surgery/scar-revision-dubai',
        destination: '/treatments/reconstructive-surgery',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig

