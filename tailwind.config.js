/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Final Main Concept Official Palette — Drama Arena 5102
        navy: {
          DEFAULT: '#053765',
          dark: '#032342',
          deep: '#02182E',
          light: '#0A4E8C',
        },
        teal: {
          DEFAULT: '#026f7a',
          dark: '#014F57',
          light: '#048C9A',
          soft: '#E6F1F2',
        },
        bone: {
          DEFAULT: '#EDE8E2',
          dark: '#DFD8CF',
          light: '#F6F3EE',
          pure: '#FAF8F5',
        },
        gold: {
          DEFAULT: '#B58A3C',
          dark: '#8C6828',
          light: '#D4AC5E',
          pale: '#F3E3C2',
        },
      },
      fontFamily: {
        mileast: ['Mileast', '"Cormorant Garamond"', 'Georgia', 'serif'],
        alverata: ['Alverata', 'Alverata Lt', '"Cormorant Garamond"', 'Georgia', 'serif'],
        arabic: ['Naveid', '"Amiri"', '"Traditional Arabic"', 'serif'],
        serif: ['Alverata', '"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['Mileast', '"Cormorant Garamond"', 'Georgia', 'serif'],
        'cormorant-sc': ['"Cormorant SC"', 'Alverata', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
