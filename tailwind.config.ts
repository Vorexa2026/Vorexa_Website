import type { Config } from "tailwindcss";

// Shared brand values are defined in app/globals.css.
const config: Config = {
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "var(--vx-panel)", // Deep Navy — corporate foundation and dark UI
        midnight: "var(--vx-canvas)", // Hero depth and premium backgrounds
        panel: "var(--vx-panel)", // Panel Navy — cards and application surfaces
        blue: "var(--vx-blue)", // Electric Blue — master digital action colour
        cyan: "var(--vx-accent)", // Signal highlight and Vorexa glow
        "atlas-bronze": "#B87333",
        "atlas-gold": "#E2A85B",
        "core-teal": "#0FAE9C",
        "core-mint": "#29E0CF",
        charcoal: "var(--vx-canvas)",
        offwhite: "var(--vx-ice)",
        border: "var(--vx-line)",
        muted: "var(--vx-mist)",
        coolgray: "var(--vx-mist)",
      },
      fontFamily: {
        heading: ["var(--font-vorexa-display)", "system-ui", "sans-serif"],
        body: ["var(--font-vorexa-body)", "system-ui", "-apple-system", "sans-serif"],
      },
      maxWidth: {
        content: "1280px",
      },
      borderRadius: {
        card: "12px",
        panel: "16px",
      },
      spacing: {
        4.5: "18px",
      },
    },
  },
  plugins: [],
};
export default config;
