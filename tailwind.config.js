/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: '#7B1526',
          50: '#FAF0F1',
          100: '#F2DBDE',
          200: '#E3B7BD',
          300: '#CD8A93',
          400: '#B25C69',
          500: '#96394A',
          600: '#7B1526',
          700: '#630F1E',
          800: '#4C0A16',
          900: '#380710',
          950: '#210409',
        },
        coral: '#B23A3A',
        gold: {
          DEFAULT: '#C2A05F',
          deep: '#8F6B36',
          pale: '#E8D8B8',
        },
        mutedblue: '#40657F',
        cream: '#F6F1E7',
        ivory: '#FCF9F3',
        ink: '#241715',
        blush: '#EAD7D3',
        sage: '#6C7A63',
        brass: '#A9843F',
        paper: '#F6F1E7',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        roman: ['Marcellus', '"Cormorant Garamond"', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        deva: ['"Noto Serif Devanagari"', 'serif'],
        'deva-sans': ['"Noto Sans Devanagari"', 'sans-serif'],
        sans: ['"Noto Sans Devanagari"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        label: '0.28em',
        wide2: '0.16em',
      },
      boxShadow: {
        card: '0 30px 70px -38px rgba(36, 23, 21, 0.42)',
        canvas: '0 30px 70px -24px rgba(20, 12, 12, 0.45), 0 2px 6px rgba(20, 12, 12, 0.15)',
        soft: '0 1px 0 rgba(36, 23, 21, 0.05)',
        plate: '0 1px 2px rgba(36, 23, 21, 0.05), 0 18px 44px -34px rgba(36, 23, 21, 0.45)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) rotate(-4deg)' },
          '50%': { transform: 'translate3d(0, -14px, 0) rotate(2deg)' },
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-2.5deg)' },
          '50%': { transform: 'rotate(2.5deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        marquee: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
      },
      animation: {
        float: 'float 9s ease-in-out infinite',
        sway: 'sway 7s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
        marquee: 'marquee 52s linear infinite',
      },
    },
  },
  plugins: [],
}
