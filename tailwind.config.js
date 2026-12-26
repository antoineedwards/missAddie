/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    screens: {
      xs: "480px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      colors: {
        brand: {
          50: "#f2f9f5",
          100: "#e1f2e8",
          500: "#227248",
          700: "#175234",
          800: "#13422a",
          900: "#0c281a",
        },
      },
    },
  },
  plugins: [],
};
