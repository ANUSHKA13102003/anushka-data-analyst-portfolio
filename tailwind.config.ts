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
        ivory: "#050816",
        paper: "#0B1226",
        ink: "#E9EEFB",
        "ink-muted": "#A9B4CF",
        "ink-soft": "#8B96B1",
        cobalt: "#8AA0FF",
        "cobalt-dark": "#6C86F5",
        coral: "#F58AB6",
        "coral-deep": "#F7A3C6",
        teal: "#4FD8E8",
        "teal-deep": "#7DE3EF",
        amber: "#E8BA7A",
        "amber-deep": "#F2CE98",
        line: "#1B2640",
        "line-strong": "#2B3A5E",
      },
      fontFamily: {
        serif: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
      },
      backgroundImage: {
        "editorial-grid":
          "linear-gradient(to right, rgba(148, 163, 255, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 255, 0.055) 1px, transparent 1px)",
        "editorial-dots":
          "radial-gradient(rgba(148, 163, 255, 0.16) 1px, transparent 1px)",
        "brand-gradient":
          "linear-gradient(100deg, #67E8F9 0%, #818CF8 48%, #C084FC 100%)",
        "button-gradient":
          "linear-gradient(100deg, #6366F1 0%, #7C5CFF 55%, #4F8DF7 100%)",
      },
      boxShadow: {
        editorial: "0 24px 60px -30px rgba(0, 0, 0, 0.7)",
        card: "0 14px 44px -24px rgba(0, 0, 0, 0.7)",
        glow: "0 0 60px -12px rgba(124, 140, 255, 0.55)",
      },
    },
  },
  plugins: [],
};

export default config;
