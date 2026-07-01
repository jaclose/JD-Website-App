import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./styles/**/*.css",
  ],
  theme: {
    extend: {
      colors: {
        "bg-canvas": "rgb(var(--bg-canvas-rgb) / <alpha-value>)",
        "bg-0": "rgb(var(--bg-0-rgb) / <alpha-value>)",
        "bg-1": "rgb(var(--bg-1-rgb) / <alpha-value>)",
        "bg-2": "rgb(var(--bg-2-rgb) / <alpha-value>)",
        "bg-3": "rgb(var(--bg-3-rgb) / <alpha-value>)",
        "bg-shell": "rgb(var(--bg-shell-rgb) / <alpha-value>)",
        "bg-elevated": "rgb(var(--bg-elevated-rgb) / <alpha-value>)",
        "bg-panel": "rgb(var(--bg-panel-rgb) / <alpha-value>)",
        "bg-panel-strong": "rgb(var(--bg-panel-strong-rgb) / <alpha-value>)",
        glass: "rgb(var(--bg-glass-rgb) / <alpha-value>)",
        "text-strong": "rgb(var(--text-strong-rgb) / <alpha-value>)",
        "text-body": "rgb(var(--text-body-rgb) / <alpha-value>)",
        "text-muted": "rgb(var(--text-muted-rgb) / <alpha-value>)",
        "text-faint": "rgb(var(--text-faint-rgb) / <alpha-value>)",
        "brand-royal": "rgb(var(--brand-royal-rgb) / <alpha-value>)",
        "brand-royal-2": "rgb(var(--brand-royal-2-rgb) / <alpha-value>)",
        "brand-silver-blue": "rgb(var(--brand-silver-blue-rgb) / <alpha-value>)",
        "brand-pale-blue": "rgb(var(--brand-pale-blue-rgb) / <alpha-value>)",
        "accent-gold": "rgb(var(--accent-gold-rgb) / <alpha-value>)",
        "accent-gold-soft": "rgb(var(--accent-gold-soft-rgb) / <alpha-value>)",
        "accent-silver": "rgb(var(--accent-silver-rgb) / <alpha-value>)",
        "accent-silver-bright": "rgb(var(--accent-silver-bright-rgb) / <alpha-value>)",
        "border-soft": "rgb(var(--border-soft-rgb) / <alpha-value>)",
        "border-mid": "rgb(var(--border-mid-rgb) / <alpha-value>)",
        "border-strong": "rgb(var(--border-strong-rgb) / <alpha-value>)",
        "line-ornament": "rgb(var(--line-ornament-rgb) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Iowan Old Style", "Palatino Linotype", "Book Antiqua", "Georgia", "serif"],
        body: ["var(--font-body)", "Avenir Next", "Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
      },
      maxWidth: {
        shell: "var(--container-shell)",
        "shell-wide": "var(--container-wide)",
        reading: "var(--container-reading)",
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
        "2xl": "var(--radius-2xl)",
        "3xl": "var(--radius-3xl)",
        "4xl": "var(--radius-4xl)",
      },
      boxShadow: {
        glass: "var(--shadow-glass)",
        featured: "var(--shadow-glass-featured)",
        panel: "var(--shadow-panel)",
        floating: "var(--shadow-floating)",
        hero: "var(--shadow-hero-card)",
        luminous: "var(--shadow-luminous)",
        soft: "var(--shadow-sm)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",
        xl: "var(--shadow-xl)",
      },
      backdropBlur: {
        sm: "var(--blur-sm)",
        md: "var(--blur-md)",
        lg: "var(--blur-lg)",
        xl: "var(--blur-xl)",
        "2xl": "var(--blur-2xl)",
        "3xl": "var(--blur-3xl)",
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -10px, 0)" },
        },
        "halo-pulse": {
          "0%, 100%": { opacity: "0.3", transform: "scale(0.98)" },
          "50%": { opacity: "0.72", transform: "scale(1.02)" },
        },
        shimmer: {
          "0%, 100%": { opacity: "0.28" },
          "50%": { opacity: "0.6" },
        },
        breathe: {
          "0%, 100%": { opacity: "0.36", transform: "scale(0.98)" },
          "50%": { opacity: "0.72", transform: "scale(1.03)" },
        },
      },
      animation: {
        drift: "drift 6s ease-in-out infinite",
        "halo-pulse": "halo-pulse 3.6s ease-in-out infinite",
        shimmer: "shimmer 4s ease-in-out infinite",
        breathe: "breathe 5.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
