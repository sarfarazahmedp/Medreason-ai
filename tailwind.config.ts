import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Instrument Serif", "Georgia", "serif"],
        sans: ["Geist", "system-ui", "sans-serif"],
      },
      colors: {
        cream: "#f7f4ef",
        sage: {
          50: "#f0f5f2",
          100: "#d8eae3",
          200: "#b0d4c6",
          300: "#7fb8a2",
          400: "#4d9b7d",
          500: "#147860",
          600: "#0d5c47",
          700: "#0a4737",
          800: "#073328",
          900: "#041f18",
        },
        warm: {
          50: "#f7f4ef",
          100: "#ede8df",
          200: "#ddd5c6",
          300: "#c9bfac",
          400: "#b5a892",
          500: "#9e9079",
          600: "#847661",
          700: "#6a5d4c",
          800: "#504539",
          900: "#36302a",
        },
      },
      animation: {
        "fade-up": "fadeUp .35s cubic-bezier(.16,1,.3,1) both",
        "pulse-ring": "pulseRing 2s infinite",
        blink: "blink 1.2s infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        pulseRing: {
          "0%,100%": { boxShadow: "0 0 0 0 rgba(20,120,96,.3)" },
          "50%": { boxShadow: "0 0 0 7px rgba(20,120,96,0)" },
        },
        blink: {
          "0%,100%": { opacity: "0.3", transform: "scale(.8)" },
          "50%": { opacity: "1", transform: "scale(1.1)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
