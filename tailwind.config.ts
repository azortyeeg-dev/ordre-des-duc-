import type { Config } from "tailwindcss";

// ============================================================
//  THÈME « ORDRE DES DUCS »
//  Palettes : bordeaux (rouge profond), gold (or bourguignon),
//  nuit (noirs chauds) et parchemin (clairs médiévaux).
// ============================================================
const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bordeaux: {
          DEFAULT: "#7a1029",
          50: "#fdf2f5",
          100: "#fbe4e9",
          200: "#f5c3cf",
          300: "#ec93a8",
          400: "#e05d7c",
          500: "#d23357",
          600: "#bd1e42",
          700: "#9c1738",
          800: "#7a1029",
          900: "#520a1c",
          950: "#2e0410",
        },
        gold: {
          DEFAULT: "#d4a426",
          50: "#fbf9eb",
          100: "#f6f0cf",
          200: "#eedfa2",
          300: "#e6c96f",
          400: "#ddb64a",
          500: "#d4a426",
          600: "#b7871d",
          700: "#93681a",
          800: "#77521b",
          900: "#63431b",
        },
        nuit: {
          DEFAULT: "#0d0a0b",
          50: "#f5f4f5",
          100: "#e3e1e2",
          200: "#c9c5c7",
          300: "#a49ea2",
          400: "#787379",
          500: "#585259",
          600: "#453f47",
          700: "#373138",
          800: "#211d22",
          900: "#151114",
          950: "#0d0a0b",
        },
        parchemin: {
          DEFAULT: "#f5ead3",
          light: "#fbf4e4",
          dark: "#e8d9ba",
        },
      },
      fontFamily: {
        display: ["var(--font-cinzel)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(180deg, #0d0a0b 0%, #2e0410 55%, #0d0a0b 100%)",
        "gold-gradient":
          "linear-gradient(135deg, #e6c96f 0%, #d4a426 40%, #93681a 100%)",
      },
      boxShadow: {
        gold: "0 0 40px -10px rgba(212, 164, 38, 0.5)",
        "card-glow":
          "0 20px 60px -20px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(212, 164, 38, 0.15)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
