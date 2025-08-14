import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // FIBA 3x3 color scheme
        fiba: {
          navy: {
            50: "#e8eaf6",
            100: "#c5cae9", 
            200: "#9fa8da",
            300: "#7986cb",
            400: "#5c6bc0",
            500: "#3f51b5", // Main FIBA blue
            600: "#3949ab",
            700: "#303f9f",
            800: "#283593",
            900: "#1a237e", // Dark FIBA blue
          },
          orange: {
            50: "#fff3e0",
            100: "#ffe0b2",
            200: "#ffcc80",
            300: "#ffb74d",
            400: "#ffa726",
            500: "#ff9800", // Main FIBA orange
            600: "#fb8c00",
            700: "#f57c00",
            800: "#ef6c00",
            900: "#e65100", // Dark FIBA orange
          }
        },
        primary: {
          50: "#e8eaf6",
          100: "#c5cae9",
          200: "#9fa8da", 
          300: "#7986cb",
          400: "#5c6bc0",
          500: "#3f51b5",
          600: "#3949ab",
          700: "#303f9f",
          800: "#283593",
          900: "#1a237e",
          DEFAULT: "#1a237e",
          foreground: "#ffffff",
        },
        secondary: {
          50: "#fff3e0",
          100: "#ffe0b2",
          200: "#ffcc80",
          300: "#ffb74d",
          400: "#ffa726", 
          500: "#ff9800",
          600: "#fb8c00",
          700: "#f57c00",
          800: "#ef6c00",
          900: "#e65100",
          DEFAULT: "#ff6f00",
          foreground: "#ffffff",
        },
        success: {
          DEFAULT: "#4caf50",
          foreground: "#ffffff",
        },
        warning: {
          DEFAULT: "#ff9800",
          foreground: "#ffffff",
        },
        danger: {
          DEFAULT: "#f44336",
          foreground: "#ffffff",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
