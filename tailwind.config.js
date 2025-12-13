/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#000000',
          500: '#000000', // Black as primary
          900: '#212121',
        },
        accent: {
          DEFAULT: '#6200EE',
          500: '#6200EE',
        },
        surface: {
          DEFAULT: '#F6F6F6',
          dark: '#121212',
        },
        success: '#05944F',
        error: '#D32F2F',
      },
    },
  },
  plugins: [],
}
