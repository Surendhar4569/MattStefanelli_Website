/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Sophisticated European Luxury Medical Palette
        // References: Aesop, DrapesOS, Awwwards Editorial
        primary: {
          DEFAULT: '#222522', // Deep Charcoal
          dark: '#141614',
          light: '#333733',
        },
        accent: {
          DEFAULT: '#A58C6A', // Muted Bronze
          hover: '#8E7757',
          light: '#B8A282',
          dark: '#7A6445',
        },
        surface: {
          ivory: '#F4F0E8',   // Warm Ivory
          white: '#FFFFFF',   // Pure White
          stone: '#D9D0C3',   // Soft Stone
          alt: '#F4F0E8',     // Warm Ivory alternate
          subtle: '#FAF7F2',  // Ultra-light Ivory
          charcoal: '#222522',// Deep Charcoal
        },
        ink: {
          DEFAULT: '#222522', // Deep Charcoal Main Text
          heading: '#222522', // Deep Charcoal Headings
          muted: '#77766F',   // Warm Grey Secondary Text
          stone: '#D9D0C3',   // Soft Stone Light Text
          bronze: '#A58C6A',  // Muted Bronze Text Accent
        },
        line: {
          DEFAULT: '#D9D0C3', // Soft Stone Hairline
          subtle: '#EAE4DC',  // Faint Stone Border
          strong: '#A58C6A',  // Bronze Accent Border
          dark: '#333733',    // Dark Section Border
        },

        // Direct Named Tokens for Clean Styling
        ivory: {
          DEFAULT: '#F4F0E8',
          50: '#FAF8F5',
          100: '#F4F0E8',
          200: '#EAE4DC',
          300: '#D9D0C3',
        },
        charcoal: {
          DEFAULT: '#222522',
          dark: '#141614',
          light: '#333733',
          muted: '#77766F',
        },
        bronze: {
          DEFAULT: '#A58C6A',
          hover: '#8E7757',
          light: '#B8A282',
          pale: '#F1ECE4',
        },
        stone: {
          DEFAULT: '#D9D0C3',
          light: '#EAE4DC',
          dark: '#BDB3A4',
        },
        warmgrey: {
          DEFAULT: '#77766F',
          light: '#9E9D96',
          dark: '#585751',
        },

        // Backward compatibility mappings
        petrol: {
          DEFAULT: '#222522',
          dark: '#141614',
          light: '#333733',
        },
        teal: {
          DEFAULT: '#A58C6A',
          dark: '#8E7757',
          light: '#B8A282',
        },
        mist: {
          DEFAULT: '#F4F0E8',
          light: '#FFFFFF',
          dark: '#EAE4DC',
        },
        slate: {
          DEFAULT: '#77766F',
          muted: '#77766F',
          light: '#9E9D96',
        },
        aqua: {
          DEFAULT: '#D9D0C3',
          light: '#F4F0E8',
          dark: '#A58C6A',
        },
        border: {
          DEFAULT: '#D9D0C3',
          subtle: '#EAE4DC',
          strong: '#A58C6A',
        },
        navy: {
          950: '#141614',
          900: '#222522',
          DEFAULT: '#222522',
          800: '#333733',
          700: '#4D524D',
          600: '#77766F',
        },
        gold: {
          DEFAULT: '#A58C6A',
          light: '#D9D0C3',
          dark: '#8E7757',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['Manrope', 'Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(34, 37, 34, 0.04), 0 1px 2px 0 rgba(34, 37, 34, 0.02)',
        'card': '0 2px 8px 0 rgba(34, 37, 34, 0.04), 0 1px 2px 0 rgba(34, 37, 34, 0.02)',
        'elevated': '0 8px 24px -4px rgba(34, 37, 34, 0.08)',
        'modal': '0 20px 40px -8px rgba(34, 37, 34, 0.16)',
      },
      borderRadius: {
        'xs': '1px',
        'sm': '2px',
        DEFAULT: '4px',
        'md': '6px',
        'lg': '8px',
      }
    },
  },
  plugins: [],
}
