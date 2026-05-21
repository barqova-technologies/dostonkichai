import type { Config } from "tailwindcss";

const themed = (v: string) => `rgb(var(${v}) / <alpha-value>)`;

const config: Config = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: themed("--c-cream"),
        beige: themed("--c-beige"),
        peach: themed("--c-peach"),
        clay: themed("--c-clay"),
        bark: themed("--c-bark"),
        chai: themed("--c-chai"),
        ink: themed("--c-ink"),
        saffron: themed("--c-saffron"),
        nawabi: themed("--c-nawabi"),
        rose: themed("--c-rose"),
        gold: themed("--c-gold"),
        // Non-theming atmospheric tokens — stay dark/light in both modes.
        night: "#3E2A18",
        dawn: "#F7F1E8",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        hindi: ["var(--font-devanagari)", "serif"],
        kalam: ["Kalam", "cursive"],
        caveat: ["Caveat", "cursive"],
      },
      letterSpacing: {
        widest2: "0.32em",
      },
      maxWidth: {
        editorial: "84rem",
      },
      screens: {
        "3xl": "1920px",
      },
    },
  },
  plugins: [],
};

export default config;
