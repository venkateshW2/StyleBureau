/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./js/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        'noir-charcoal': '#2B2B2B',
        'warm-cream': '#FAF8F3',
        'champagne-white': '#FFFFFF',

        // Accent Colors
        'accent-gold': '#C9A961',
        'rich-gold': '#B8934A',
        'soft-gold': '#E8DCC4',

        // Supporting Colors
        'warm-taupe': '#8B7355',
        'soft-gray': '#686868',
        'light-sage': '#A8A895',
        'blush-beige': '#F0EBE3',

        // Functional Colors
        'success-green': '#7A9D7E',
        'error-terracotta': '#C17767',
        'info-slate': '#6B7280'
      },
      fontFamily: {
        'display': ['Cormorant Garamond', 'Georgia', 'serif'],
        'headline': ['Libre Baskerville', 'Times New Roman', 'serif'],
        'body': ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        'accent': ['Italiana', 'serif']
      },
      fontSize: {
        'xs': ['12px', { lineHeight: '1.5' }],
        'sm': ['14px', { lineHeight: '1.5' }],
        'base': ['18px', { lineHeight: '1.8' }],
        'lg': ['20px', { lineHeight: '1.6' }],
        'xl': ['24px', { lineHeight: '1.4' }],
        '2xl': ['32px', { lineHeight: '1.4' }],
        '3xl': ['48px', { lineHeight: '1.3' }],
        '4xl': ['64px', { lineHeight: '1.2' }],
        '5xl': ['72px', { lineHeight: '1.2' }]
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      screens: {
        'xs': '375px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
        '3xl': '1920px'
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
