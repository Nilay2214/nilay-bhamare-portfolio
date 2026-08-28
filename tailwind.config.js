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
          DEFAULT: '#0B0B0A',
          deep: '#070706',
        },
        graphite: {
          DEFAULT: '#141412',
          light: '#1B1B18',
        },
        charcoal: {
          DEFAULT: '#1E1E1A',
          border: '#2A2A24',
          hover: '#262621',
        },
        warm: {
          white: '#F1EEE7',
          stone: '#9E9A90',
          muted: '#636059',
        },
        accent: {
          terracotta: '#A8563A',
          rust: '#A8563A',
          'rust-hover': '#B86145',
          'rust-muted': 'rgba(168, 86, 58, 0.15)',
          // Backward compatibility mappings to single terracotta accent to avoid breakage
          blue: '#A8563A',
          'blue-muted': 'rgba(168, 86, 58, 0.15)',
          amber: '#C27453',
          'amber-muted': 'rgba(194, 116, 83, 0.15)',
          emerald: '#8E9A70',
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
