/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}", // <- allows scanning your components
    ],
    theme: {
      extend: {
        fontFamily: {
          moul: ["Moul", "serif"],
        },
      },
    },
    plugins: [],
  };