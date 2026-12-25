/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        neon: {
          orange: '#F36B21',
          orangeDark: '#E85D04',
          orangeLight: '#FFF1E8',
          navy: '#172B45',
          text: '#263445',
          muted: '#667085',
          border: '#E7E9ED',
          offwhite: '#FAFAFA',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
