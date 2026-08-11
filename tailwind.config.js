/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#08070A',
          900: '#0E0D12',
          800: '#15141A',
          700: '#1C1B22',
        },
        bone: '#F3EFE9',
        fog: '#8D8894',
        amber: '#FF8A3D',
        indigo: '#5B4CFF',
      },
      fontFamily: {
        display: ['Tajawal', 'sans-serif'],
        body: ['Tajawal', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}