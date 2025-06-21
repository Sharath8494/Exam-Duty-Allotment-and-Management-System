// tailwind.config.js

module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'custom-yellow': '#FFED48', // Custom yellow color
      },
      fontFamily: {
        recoleta: ['Recoleta', 'sans-serif'],
        sans: ['Poppins', 'sans-serif'],
      },
      keyframes: {
        meteor: {
          '0%': { transform: 'translate(0, 0) rotate(-45deg)', opacity: '1' },
          '100%': { transform: 'translate(-1000px, 1000px) rotate(-45deg)', opacity: '0' },
        },
      },
      animation: {
        meteor: 'meteor 3s linear infinite',
      },
    
    },
  },
  plugins: [],
}
