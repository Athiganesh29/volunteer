/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  "#ecfeff",
          100: "#cffafe",
          200: "#a5f3fc",
          300: "#67e8f9",
          400: "#22d3ee",
          500: "#06b6d4",
          600: "#0891b2",
          700: "#0e7490",
          800: "#155e75",
          900: "#164e63",
          950: "#083344",
        },
      },
      fontFamily: {
        sans:    ["Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["Fraunces", "Georgia", "serif"],
        serif:   ["Fraunces", "Georgia", "serif"],
      },
      colors: {
        canvas: "#FBFBFA",
        ink:    "#0A0A0A",
      },
      letterSpacing: {
        "tightest": "-0.04em",
      },
      boxShadow: {
        "soft-sm": "0 1px 2px 0 rgba(10,10,10,0.04)",
        "soft":    "0 4px 24px -8px rgba(10,10,10,0.10)",
        "soft-lg": "0 12px 40px -12px rgba(10,10,10,0.14)",
        "soft-xl": "0 24px 60px -20px rgba(10,10,10,0.18)",
        "glow":    "0 8px 32px -12px rgba(14,116,144,0.30)",
        "glow-lg": "0 16px 48px -16px rgba(14,116,144,0.35)",
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(135deg, #0A0A0A 0%, #0F2A2E 55%, #134E4A 100%)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      animation: {
        "fade-up":    "fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) both",
        "fade-in":    "fadeIn 0.6s ease-out both",
        "slide-down": "slideDown 0.3s ease-out both",
        "float":      "float 6s ease-in-out infinite",
        "reveal":     "reveal 0.9s cubic-bezier(0.16,1,0.3,1) both",
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideDown: {
          "0%":   { opacity: "0", transform: "translateY(-8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-14px)" },
        },
        reveal: {
          "0%":   { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
