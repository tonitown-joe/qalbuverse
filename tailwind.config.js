/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "islamic-primary": "#00F3FF",
        "islamic-secondary": "#22D3EE",
      },
      fontFamily: {
        sans: ["Rajdhani", "sans-serif"],
        serif: ["Tajawal", "serif"],
      },
    },
  },
  plugins: [],
};
