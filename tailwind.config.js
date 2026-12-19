/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/(frontend)/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./Header/**/*.{js,ts,jsx,tsx,mdx}",
    "./Footer/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Original palette, kept for the account area and the paused chain catalog.
        ivory: '#FFFFF0',
        'off-white': '#FAFAF8',
        'warm-white': '#F5F5F0',
        charcoal: '#2C2C2C',
        'deep-charcoal': '#1A1A1A',
        'soft-black': '#0A0A0A',
        'glacier-grey': '#8E9196',
        'glacier-grey-light': '#A3A7AC',
        'rose-gold': '#B89778',
        taupe: '#8B7D6B',
        'warm-gray': '#A9A9A9',
        'soft-beige': '#E8E3D9',
        stone: '#D4CFC5',

        // 2026 redesign. Warm "bench" blacks, paper ivories and one metal accent.
        ink: {
          DEFAULT: '#0C0B0A',
          900: '#0C0B0A',
          800: '#12110F',
          700: '#191714',
          600: '#221F1B',
          500: '#2E2A25',
        },
        paper: {
          DEFAULT: '#FAF7F0',
          50: '#FDFBF7',
          100: '#FAF7F0',
          200: '#F3EEE3',
          300: '#E8E0D0',
          400: '#D9CEB8',
        },
        gold: {
          DEFAULT: '#C9A45E',
          light: '#E2C68D',
          pale: '#F1E3C2',
          deep: '#8A6A2C',
          ink: '#6E5321',
        },
        mist: {
          // text on ink
          DEFAULT: '#F4EFE6',
          200: '#DDD6CA',
          300: '#BDB5A8',
          400: '#9A9285',
        },
        umber: {
          // text on paper
          DEFAULT: '#1B1815',
          700: '#3A342D',
          600: '#5A5249',
          500: '#776E63',
        },
      },
      fontFamily: {
        heading: ['var(--font-heading)'],
        body: ['var(--font-body)'],
        accent: ['var(--font-accent)'],
      },
      maxWidth: {
        prose: '68ch',
        site: '76rem',
      },
      letterSpacing: {
        eyebrow: '0.22em',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'sheen': 'sheen 7s ease-in-out infinite',
        'float-slow': 'floatSlow 9s ease-in-out infinite',
        'spin-slow': 'spin 40s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        sheen: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      transitionTimingFunction: {
        jewel: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
