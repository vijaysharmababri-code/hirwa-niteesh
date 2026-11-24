/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sage: "hsl(var(--sage))",
        "sage-deep": "hsl(var(--sage-deep))",
        "sage-soft": "hsl(var(--sage-soft))",
        cream: "hsl(var(--cream))",
        gold: "hsl(var(--gold))",
        "gold-soft": "hsl(var(--gold-soft))",
        rose: "hsl(var(--rose))",
        "rose-deep": "hsl(var(--rose-deep))",
        ink: "hsl(var(--ink))",
        // Enhanced Tropical Color Palette
        ocean: {
          teal: "#9D174D",
          dark: "#831843",
          light: "#BE185D",
        },
        tropical: {
          turquoise: "#BE185D",
          aqua: "#DB2777",
        },
        coral: {
          pink: "#E76F79",
          deep: "#C44A54",
        },
        sunset: {
          orange: "#E98A49",
          glow: "#ffaa6b",
        },
        warm: {
          gold: "#C58B2E",
          amber: "#D97706",
          light: "#FDE68A",
        },
        sand: {
          cream: "#FFF7EA",
          warm: "#F5E6CC",
        },
        charcoal: {
          deep: "#25323B",
          slate: "#1e293b",
        },
      },
      fontFamily: {
        script: ["'Australian Mirages'", "'Great Vibes'", "cursive"],
        "serif-display": ["'Kurale'", "'Cormorant Garamond'", "serif"],
        cinzel: ["'Cinzel'", "serif"],
        sans: ["'Kurale'", "'Cormorant Garamond'", "sans-serif"],
        body: ["'Kurale'", "'Cormorant Garamond'", "serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "float-petal": {
          "0%": { transform: "translateY(-10vh) translate(0) rotate(0)", opacity: "0" },
          "10%": { opacity: "0.9" },
          "90%": { opacity: "0.9" },
          "100%": { transform: "translateY(110vh) translate(40px) rotate(360deg)", opacity: "0" },
        },
        drift: {
          "0%, 100%": { transform: "translateY(0) rotate(0)" },
          "50%": { transform: "translateY(-12px) rotate(8deg)" },
        },
        shimmer: {
          "0%, 100%": { opacity: "0.85", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.04)" },
        },
        "logo-reveal-small-to-big": {
          "0%": { transform: "scale(0.2)", opacity: "0", filter: "blur(12px)" },
          "65%": { transform: "scale(1.05)", opacity: "1", filter: "blur(0px)" },
          "100%": { transform: "scale(1)", opacity: "1", filter: "blur(0px)" },
        },
        "envelope-open": {
          "0%": { transform: "scale(1) rotateX(0)" },
          "50%": { transform: "scale(1.05) rotateX(-15deg)" },
          "100%": { transform: "scale(1.4) rotateX(-90deg)", opacity: "0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "hero-video-zoom": {
          "0%": { transform: "scale(1) translate(0)", filter: "brightness(1) contrast(1)" },
          "33%": { transform: "scale(1.06) translate(-1%, -0.8%)", filter: "brightness(1.03) contrast(1.02)" },
          "66%": { transform: "scale(1.08) translate(0.8%, -1.2%)", filter: "brightness(0.98) contrast(1.01)" },
          "100%": { transform: "scale(1) translate(0)", filter: "brightness(1) contrast(1)" },
        },
        "hero-sunlight": {
          "0%, 100%": { opacity: "0.3", transform: "translate(-4%) translateY(-3%) scale(1)" },
          "50%": { opacity: "0.75", transform: "translate(4%) translateY(3%) scale(1.05)" },
        },
        "hero-water-ripple": {
          "0%, 100%": { opacity: "0.4", transform: "scaleY(1) translateY(0)" },
          "50%": { opacity: "0.85", transform: "scaleY(1.08) translateY(-4px)" },
        },
        "bounce-slow": {
          "0%, 100%": { transform: "translateY(0)", opacity: "1" },
          "50%": { transform: "translateY(8px)", opacity: "0.5" },
        },
      },
      animation: {
        "float-petal": "float-petal linear infinite",
        drift: "drift 6s ease-in-out infinite",
        shimmer: "shimmer 3s ease-in-out infinite",
        "logo-slow-zoom": "logo-reveal-small-to-big 2.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "envelope-open": "envelope-open 1s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "fade-up": "fade-up 1s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 1.2s ease-out both",
        "hero-video-zoom": "hero-video-zoom 26s ease-in-out infinite alternate",
        "hero-sunlight": "hero-sunlight 12s ease-in-out infinite alternate",
        "hero-water-ripple": "hero-water-ripple 6s ease-in-out infinite alternate",
        "bounce-slow": "bounce-slow 1.5s ease-in-out infinite",
      },
      boxShadow: {
        elegant: "0 20px 60px -20px hsl(195 65% 25% / 0.25)",
        soft: "0 8px 30px -10px hsl(195 50% 20% / 0.15)",
        gold: "0 10px 40px -10px hsl(38 80% 50% / 0.35)",
        card: "0 15px 35px -5px rgba(8, 126, 139, 0.15), 0 5px 15px rgba(0, 0, 0, 0.08)",
      },
    },
  },
  plugins: [],
};
