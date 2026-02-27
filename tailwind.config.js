/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          base: '#0a0a0f',
          card: '#13131f',
          border: '#1e1e30',
        },
      },
    },
  },
  plugins: [],
}
