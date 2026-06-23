import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          light: '#F5E6C8',
          DEFAULT: '#D4AF37',
          dark: '#B8860B',
        },
        mystic: {
          700: '#2d1f3d',
          800: '#1a1025',
          900: '#0d0a15',
        },
        text: {
          primary: '#F5F5DC',
          secondary: 'rgba(245, 245, 220, 0.8)',
          muted: 'rgba(245, 245, 220, 0.5)',
        },
      },
      fontFamily: {
        sans: ['Noto Sans SC', 'sans-serif'],
        serif: ['Noto Serif SC', 'serif'],
      },
      backdropBlur: {
        xl: '20px',
        '2xl': '24px',
      },
    },
  },
  plugins: [],
}
export default config
