/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        stream: {
          bg: '#080D18',
          surface: '#101B2D',
          card: '#101B2D',
          'card-hover': '#17243A',
          text: '#F7F8FC',
          muted: '#A5B3C7',
          dim: '#6E829D',
          red: '#C92135',
          'red-hover': '#F04452',
          blue: '#1260A5',
          'blue-highlight': '#3289D3',
          border: '#293B53',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      letterSpacing: {
        cinematic: '0.2em',
        widest: '0.14em',
      },
    },
  },
  plugins: [],
}
