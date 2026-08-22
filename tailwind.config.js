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
        obsidian: {
          DEFAULT: '#090A0D',
          deep: '#060709',
        },
        graphite: {
          DEFAULT: '#15171C',
          light: '#1A1D23',
        },
        charcoal: {
          DEFAULT: '#1D2026',
          border: '#282C35',
          hover: '#232730',
        },
        warm: {
          white: '#F3F0E8',
          stone: '#A7A39A',
          muted: '#6B6862',
        },
        accent: {
          blue: '#6E8CFF',
          'blue-muted': 'rgba(110, 140, 255, 0.15)',
          amber: '#D6A85F',
          'amber-muted': 'rgba(214, 168, 95, 0.15)',
          emerald: '#10B981',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      letterSpacing: {
        cinematic: '0.25em',
        widest: '0.15em',
      },
    },
  },
  plugins: [],
}
