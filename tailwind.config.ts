import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/themes/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "rgb(var(--bg-primary-rgb) / <alpha-value>)",
        champagne: "rgb(var(--bg-secondary-rgb) / <alpha-value>)",
        burgundy: "rgb(var(--bg-accent-dark-rgb) / <alpha-value>)",
        charcoal: "rgb(var(--bg-cinematic-rgb) / <alpha-value>)",
        gold: "rgb(var(--accent-gold-rgb) / <alpha-value>)",
        ink: {
          primary: "rgb(var(--text-primary-rgb) / <alpha-value>)",
          secondary: "rgb(var(--text-secondary-rgb) / <alpha-value>)",
          inverse: "rgb(var(--text-inverse-rgb) / <alpha-value>)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        script: ["var(--font-script)", "cursive"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        arch: "999px 999px 16px 16px",
        sheet: "28px",
      },
      boxShadow: {
        editorial: "0 20px 50px -15px rgba(22, 22, 24, 0.14)",
        sheet: "0 -12px 40px -10px rgba(22, 22, 24, 0.22)",
      },
    },
  },
  plugins: [],
};

export default config;