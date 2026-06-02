/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        background: "#0e1417",
        "surface-deep": "#0A0A0B",
        surface: "#0e1417",
        "surface-raised": "#1C1C1F",
        "surface-container": "#1a2123",
        "surface-container-high": "#242b2e",
        "surface-container-highest": "#2f3639",
        primary: "#a4e6ff",
        "primary-container": "#00d1ff",
        "primary-fixed": "#b7eaff",
        "text-bright": "#F4F4F5",
        "text-dim": "#94949E",
        "on-surface": "#dde3e7",
        "on-surface-variant": "#bbc9cf",
        outline: "#859399",
        "outline-variant": "#3c494e",
        "border-subtle": "#2D2D30",
        warning: "#ffba49",
        "warning-container": "#feb127",
        error: "#ffb4ab",
      },
      fontFamily: {
        sans: ["Space Grotesk", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      maxWidth: {
        site: "1200px",
      },
      boxShadow: {
        "primary-glow": "0 0 24px rgba(164, 230, 255, 0.18)",
      },
    },
  },
  plugins: [],
};
