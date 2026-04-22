import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "#070910",
        panel: "#111423",
        panelSoft: "#171b31",
        accent: "#58a6ff",
        accentViolet: "#8b5cf6",
        textMain: "#e7e8ee",
        textSub: "#a7afc7"
      },
      boxShadow: {
        neon: "0 0 0 1px rgba(88,166,255,0.22), 0 8px 24px rgba(91,71,255,0.25)"
      },
      backgroundImage: {
        glow: "radial-gradient(circle at top left, rgba(88,166,255,0.2), transparent 40%), radial-gradient(circle at 80% 10%, rgba(139,92,246,0.2), transparent 35%)"
      }
    }
  },
  plugins: []
};

export default config;
