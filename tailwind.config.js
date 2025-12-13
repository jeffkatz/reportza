/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          500: '#6200EE', // Light mode primary
          900: '#23036A',
        },
        secondary: {
          400: '#FFD700',
        },
        success: '#28a745',
        error: '#dc3545',
      },
    },
  },
  plugins: [],
}
