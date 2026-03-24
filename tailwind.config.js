/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#fff0f6",
          100: "#ffd6e8",
          200: "#ffadd2",
          300: "#ff85bc",
          400: "#f95ca4",
          500: "#ec4899", // main brand pink
          600: "#d6336c",
          700: "#a61e4d",
          800: "#7a1236",
          900: "#4e0a20",
        },
        gold: {
          300: "#fde68a",
          400: "#fbbf24", // accent
          500: "#f59e0b",
          600: "#d97706",
        },
        dark: {
          900: "#0d0d0d",
          800: "#1a1a1a",
          700: "#2a2a2a",
          600: "#3a3a3a",
        },
      },
      fontFamily: {
        heading: ["'Playfair Display'", "Georgia", "serif"],
        body: ["'Inter'", "system-ui", "sans-serif"],
        accent: ["'Cormorant Garamond'", "Georgia", "serif"],
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, #1a1a1a 0%, #2d0a1e 50%, #1a1a1a 100%)",
        "card-gradient":
          "linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.85) 100%)",
        "pink-glow":
          "radial-gradient(ellipse at center, rgba(236,72,153,0.15) 0%, transparent 70%)",
      },
      boxShadow: {
        "pink-glow": "0 0 30px rgba(236, 72, 153, 0.3)",
        "gold-glow": "0 0 20px rgba(251, 191, 36, 0.25)",
        "card-hover": "0 20px 60px rgba(0,0,0,0.4)",
      },
      animation: {
        "fade-in-up": "fadeInUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
        "slide-in-left": "slideInLeft 0.6s ease forwards",
        float: "float 3s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-40px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        88: "22rem",
        112: "28rem",
        128: "32rem",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      transitionDuration: {
        400: "400ms",
      },
    },
  },
  plugins: [],
};
