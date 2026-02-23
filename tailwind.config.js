/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        gray950: "hsl(0, 0%, 17%)",
        gray400: "hsl(0, 0%, 58%)",
      },
      width: {
        w2: "1px",
      },
      translate: {
        m50: "-50%",
      },
      spacing: {
        
      }
    },
  },
  plugins: [],
};
