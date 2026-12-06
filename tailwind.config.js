/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "uda-yellow": "#F5C400",
        "deep-charcoal": "#171717",
        "warm-white": "#FAF9F5",
        "soft-grey": "#E9E7E1",
        "dark-text": "#242424",
        "muted-gold": "#C6A34A"
      },
      fontFamily: {
        serif: ["Libre Baskerville", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
