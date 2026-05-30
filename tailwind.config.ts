import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#f0f7f4",
          100: "#dceee5",
          200: "#bcddcc",
          300: "#8fc4a8",
          400: "#5fa57e",
          500: "#3d8a62",
          600: "#2d6e4d",
          700: "#25583f",
          800: "#204734",
          900: "#1b3b2d",
          950: "#0e2119",
        },
        sage: {
          50: "#f6f7f4",
          100: "#e3e6de",
          200: "#c6cdbc",
          300: "#a2ad94",
          400: "#818d70",
          500: "#657258",
          600: "#505a46",
          700: "#41493b",
          800: "#373d32",
          900: "#30352c",
          950: "#181b16",
        },
        brand: {
          purple: "#6B2D5C",
          "purple-light": "#8B4A7A",
          teal: "#0D5C5C",
          "teal-light": "#1a7a7a",
          "purple-dark": "#4a1f42",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "3xl": "1.5rem",
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-overlay":
          "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.6) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
