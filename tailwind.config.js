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
        // Approved Corporate Medical Palette (Reference: drapesos.com corporate standard)
        primary: {
          DEFAULT: '#153C46', // Deep Petrol
          dark: '#0E282F',
          light: '#1E525E',
        },
        accent: {
          DEFAULT: '#347F7C', // Muted Teal
          hover: '#296563',
          light: '#439E9B',
        },
        surface: {
          white: '#FFFFFF',   // Pure White
          alt: '#F2F6F6',     // Mist Grey
          subtle: '#EBF2F1',  // Subtle Mist Tint
          ice: '#DCEBE9',     // Pale Aqua Soft Accent
        },
        ink: {
          DEFAULT: '#263B42', // Charcoal Main Text
          heading: '#153C46', // Deep Petrol Heading
          muted: '#71818A',   // Slate Grey Secondary Text
          light: '#94A4AD',
        },
        line: {
          DEFAULT: '#E7EEEE', // Border Grey
          subtle: '#EFF4F4',
          strong: '#D0DCDC',
        },

        // Backward compatibility mappings for existing tokens
        petrol: {
          DEFAULT: '#153C46',
          dark: '#0E282F',
          light: '#1E525E',
        },
        teal: {
          DEFAULT: '#347F7C',
          dark: '#296563',
          light: '#439E9B',
        },
        mist: {
          DEFAULT: '#F2F6F6',
          light: '#FFFFFF',
          dark: '#EBF2F1',
        },
        charcoal: {
          DEFAULT: '#263B42',
          dark: '#153C46',
          muted: '#71818A',
        },
        slate: {
          DEFAULT: '#71818A',
          muted: '#71818A',
          light: '#94A4AD',
        },
        aqua: {
          DEFAULT: '#DCEBE9',
          light: '#EFF6F5',
          dark: '#BBD8D4',
        },
        border: {
          DEFAULT: '#E7EEEE',
          subtle: '#EFF4F4',
          strong: '#D0DCDC',
        },
        navy: {
          950: '#0E282F',
          900: '#153C46',
          DEFAULT: '#153C46',
          800: '#1E525E',
          700: '#276877',
          600: '#347F7C',
        },
        ivory: {
          DEFAULT: '#FFFFFF',
          50: '#F2F6F6',
          100: '#EBF2F1',
          200: '#E7EEEE',
          300: '#D0DCDC',
        },
        gold: {
          DEFAULT: '#347F7C',
          light: '#DCEBE9',
          dark: '#153C46',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(26, 46, 59, 0.04), 0 1px 2px 0 rgba(26, 46, 59, 0.02)',
        'card': '0 2px 8px 0 rgba(26, 46, 59, 0.04), 0 1px 2px 0 rgba(26, 46, 59, 0.02)',
        'elevated': '0 8px 24px -4px rgba(26, 46, 59, 0.08)',
        'modal': '0 20px 40px -8px rgba(26, 46, 59, 0.16)',
      },
      borderRadius: {
        'xs': '2px',
        'sm': '4px',
        DEFAULT: '6px',
        'md': '8px',
        'lg': '10px',
      }
    },
  },
  plugins: [],
}
