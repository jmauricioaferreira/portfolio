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
        "title-gradient-start": "#5cff78",
        "title-gradient-end": "#33889a",
        "gradient-start": "#1a202c",
        "gradient-middle": "#13303c",
        "gradient-end": "#084957",
        "primary-green": "#55a5b6",
        "border-green": "#3CB490",
        // Portfolio v2 (home)
        cream: "#FBF6EC",
        ink: "#1B1A2E",
        rust: "#C2410C",
        sun: "#FFD84D",
        butter: "#FFE9A0",
        mint: "#CFF0DD",
        aqua: "#A6E3D7",
        periwinkle: "#B9C9FF",
      },
      fontFamily: {
        quicksand: ["var(--font-quicksand)"],
        porsha: ["var(--font-porsha)"],
        grotesk: ["var(--font-grotesk)", "system-ui", "sans-serif"],
        instrument: ["var(--font-instrument)", "serif"],
        dmmono: ["var(--font-dmmono)", "monospace"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "rotate(-4deg) translateY(0)" },
          "50%": { transform: "rotate(-4deg) translateY(-8px)" },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
      },
      backgroundImage: {
        "gradient-to-r": "linear-gradient(to bottom, #5cff78 5%, #33889a 100%)",
        "gradient-primary":
          "linear-gradient(to top, #1a202c 0%, #13303c 43%, #084957 100%)",
      },
      fontSize: {
        "custom-96": ["9.6rem", { lineHeight: "1.1" }],
        "custom-64": ["6.4rem", { lineHeight: "1.15" }],
        "custom-48": ["4.8rem", { lineHeight: "1.2" }],
        "custom-32": ["3.2rem", { lineHeight: "1.35" }],
        "custom-24": ["2.4rem", { lineHeight: "1.45" }],
        "custom-18": ["1.8rem", { lineHeight: "1.5" }],
        "custom-14": ["1.4rem", { lineHeight: "1.5" }],
        "custom-12": ["1.2rem", { lineHeight: "1.5" }],
        "custom-10": ["1rem", { lineHeight: "1.5" }],
      },
    },
  },
  plugins: [],
  purge: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
};
export default config;
