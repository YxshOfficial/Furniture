/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', lg: '2rem' },
      screens: { '2xl': '1280px' },
    },
    extend: {
      colors: {
        // Warm, premium palette
        sand: {
          50: '#faf7f2',
          100: '#f4ede2',
          200: '#e8dac6',
          300: '#d9c3a3',
        },
        clay: {
          DEFAULT: '#b5683f',
          50: '#fbf2ec',
          100: '#f3ddcf',
          400: '#c8855a',
          500: '#b5683f',
          600: '#9a5332',
          700: '#7d4329',
        },
        charcoal: {
          DEFAULT: '#1a1a1a',
          800: '#242424',
          700: '#2e2e2e',
          600: '#3d3d3d',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(26,26,26,0.18)',
        'soft-lg': '0 24px 60px -18px rgba(26,26,26,0.25)',
        glass: '0 8px 32px rgba(26,26,26,0.12)',
      },
      backgroundImage: {
        'glass-light': 'linear-gradient(135deg, rgba(255,255,255,0.7), rgba(255,255,255,0.35))',
        'glass-dark': 'linear-gradient(135deg, rgba(46,46,46,0.7), rgba(36,36,36,0.45))',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '200% center' },
          '100%': { backgroundPosition: '-200% center' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      animation: {
        shimmer: 'shimmer 5s linear infinite',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
