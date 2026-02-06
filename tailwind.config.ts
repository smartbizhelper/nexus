import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          dark: "var(--color-primary-dark)",
          darker: "var(--color-primary-darker)",
        },
        bg: {
          light: "var(--color-bg-light)",
          lighter: "var(--color-bg-lighter)",
        },
        accent: {
          primary: "var(--color-accent-primary)",
          hover: "var(--color-accent-hover)",
          light: "var(--color-accent-light)",
          coral: "var(--color-accent-coral)",
          "coral-hover": "var(--color-accent-coral-hover)",
        },
        text: {
          primary: "var(--color-text-primary)",
          secondary: "var(--color-text-secondary)",
          muted: "var(--color-text-muted)",
          light: "var(--color-text-light)",
          white: "var(--color-text-white)",
        },
        border: {
          DEFAULT: "var(--color-border)",
          dark: "var(--color-border-dark)",
        },
        card: {
          bg: "var(--color-card-bg)",
        },
        section: {
          alt: "var(--color-section-alt)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        serif: ["var(--font-playfair)", "serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      fontSize: {
        xs: "var(--text-xs)",
        sm: "var(--text-sm)",
        base: "var(--text-base)",
        lg: "var(--text-lg)",
        xl: "var(--text-xl)",
        "2xl": "var(--text-2xl)",
        "3xl": "var(--text-3xl)",
        "4xl": "var(--text-4xl)",
        "5xl": "var(--text-5xl)",
        "6xl": "var(--text-6xl)",
        "7xl": "var(--text-7xl)",
        "fluid-xs": "var(--text-fluid-xs)",
        "fluid-sm": "var(--text-fluid-sm)",
        "fluid-base": "var(--text-fluid-base)",
        "fluid-lg": "var(--text-fluid-lg)",
        "fluid-xl": "var(--text-fluid-xl)",
        "fluid-2xl": "var(--text-fluid-2xl)",
        "fluid-3xl": "var(--text-fluid-3xl)",
        "fluid-4xl": "var(--text-fluid-4xl)",
        "fluid-5xl": "var(--text-fluid-5xl)",
        "fluid-6xl": "var(--text-fluid-6xl)",
        "fluid-7xl": "var(--text-fluid-7xl)",
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
export default config;
