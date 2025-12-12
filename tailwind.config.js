/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#36173B',
        accent: '#FFD166',
        'status-red': '#FF0000',
        'status-orange': '#FFA500',
        'status-green': '#00FF00',
      },
      fontFamily: {
        'sans': ['Inter', 'sans-serif'],
        'inter-bold': ['Inter-Bold', 'sans-serif'],
        'inter-semibold': ['Inter-SemiBold', 'sans-serif'],
        'inter-medium': ['Inter-Medium', 'sans-serif'],
        'inter-regular': ['Inter-Regular', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
