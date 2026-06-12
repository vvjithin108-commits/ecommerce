/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          950: '#050508',
          900: '#0b0b0f',
          800: '#12121a',
          700: '#1c1c27',
          600: '#2c2c3e',
          500: '#3e3e56',
        },
        brand: {
          purple: {
            DEFAULT: '#aa3bff',
            light: '#c084fc',
            dark: '#8b1eff',
          },
          accent: '#c084fc',
          gold: '#d4af37',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Outfit', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(-3deg)' },
          '50%': { transform: 'translateY(-20px) rotate(3deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', filter: 'drop-shadow(0 0 20px rgba(170, 59, 255, 0.4))' },
          '50%': { opacity: '0.9', filter: 'drop-shadow(0 0 40px rgba(170, 59, 255, 0.8))' },
        }
      }
    },
  },
  plugins: [],
}
