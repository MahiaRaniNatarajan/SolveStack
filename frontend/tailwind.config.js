/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "hsl(220 100% 97%)",
          100: "hsl(220 95% 93%)",
          200: "hsl(220 90% 86%)",
          300: "hsl(221 87% 75%)",
          400: "hsl(222 84% 64%)",
          500: "hsl(224 76% 56%)",
          600: "hsl(226 71% 48%)",
          700: "hsl(228 70% 40%)",
          800: "hsl(230 65% 32%)",
          900: "hsl(232 60% 22%)",
          950: "hsl(234 60% 14%)",
        },
        accent: {
          50: "hsl(280 100% 97%)",
          400: "hsl(275 85% 65%)",
          500: "hsl(272 80% 56%)",
          600: "hsl(270 75% 48%)",
        },
        ink: {
          50: "hsl(220 25% 98%)",
          100: "hsl(220 20% 95%)",
          200: "hsl(220 18% 90%)",
          300: "hsl(220 15% 82%)",
          400: "hsl(220 12% 65%)",
          500: "hsl(220 12% 50%)",
          600: "hsl(220 15% 38%)",
          700: "hsl(220 20% 26%)",
          800: "hsl(222 25% 16%)",
          900: "hsl(224 35% 9%)",
        },
        // Semantic, theme-aware tokens (use these in components)
        surface: {
          DEFAULT: "hsl(var(--surface) / <alpha-value>)",
          subtle: "hsl(var(--surface-subtle) / <alpha-value>)",
          raised: "hsl(var(--surface-raised) / <alpha-value>)",
        },
        content: {
          DEFAULT: "hsl(var(--content) / <alpha-value>)",
          muted: "hsl(var(--content-muted) / <alpha-value>)",
          subtle: "hsl(var(--content-subtle) / <alpha-value>)",
        },
        line: "hsl(var(--line) / <alpha-value>)",
      },
      fontFamily: {
        serif: ['"Fraunces"', '"Source Serif Pro"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        soft: "0 1px 2px hsl(224 35% 9% / 0.04), 0 1px 3px hsl(224 35% 9% / 0.06)",
        card: "0 4px 12px -2px hsl(224 35% 9% / 0.06), 0 2px 4px -2px hsl(224 35% 9% / 0.04)",
        cardHover:
          "0 20px 40px -12px hsl(226 71% 48% / 0.18), 0 8px 16px -8px hsl(224 35% 9% / 0.1)",
        glow: "0 0 0 4px hsl(224 76% 56% / 0.12)",
        innerSoft: "inset 0 1px 0 hsl(0 0% 100% / 0.5)",
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(hsl(220 18% 90% / 0.5) 1px, transparent 1px), linear-gradient(90deg, hsl(220 18% 90% / 0.5) 1px, transparent 1px)",
        "gradient-brand":
          "linear-gradient(135deg, hsl(226 71% 48%), hsl(270 75% 48%))",
        "gradient-mesh":
          "radial-gradient(at 20% 0%, hsl(224 76% 56% / 0.15) 0px, transparent 50%), radial-gradient(at 80% 0%, hsl(272 80% 56% / 0.12) 0px, transparent 50%), radial-gradient(at 50% 100%, hsl(220 100% 97%) 0px, transparent 50%)",
      },
      keyframes: {
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-in-up": "fade-in-up 0.4s ease-out",
        "fade-in": "fade-in 0.3s ease-out",
        shimmer: "shimmer 2s linear infinite",
      },
    },
  },
  plugins: [],
};
