/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#f0f4ff',
          100: '#dde6ff',
          200: '#c2d0ff',
          300: '#9db0ff',
          400: '#7585ff',
          500: '#5561f5',
          600: '#4040e8',
          700: '#3530cc',
          800: '#2c2ba4',
          900: '#292b82',
          950: '#19194c',
        },
        level: {
          a1: '#22c55e',
          a2: '#84cc16',
          b1: '#eab308',
          b2: '#f97316',
          c1: '#ef4444',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
    },
  },
  plugins: [],
};
