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
        // ComCreate Brand Colors - Space Theme
        "tech-blue": "#1873FA",
        "neon-violet": "#A153F2",
        "digital-sky": "#3FDAF9",
        "black": "#1D1D1B",
        "deep-space": "#0A0A0B",
        "nebula-dark": "#12121A",
        "white": "#FFFFFF",
        "star-white": "#F8F9FA",
        "cosmic-gray": "#8B8B9A",

        // Primary color mapping
        primary: {
          DEFAULT: "#1873FA",
          50: "#F0F7FF",
          100: "#E0EEFF",
          200: "#C1DEFF",
          300: "#A1CDFF",
          400: "#82BDFF",
          500: "#6AADFF",
          600: "#1873FA",
          700: "#0A5AC4",
          800: "#084298",
          900: "#063470",
          950: "#041F47",
        },

        // Accent color mapping
        accent: {
          DEFAULT: "#A153F2",
          50: "#FAF5FF",
          100: "#F5EBFF",
          200: "#EBD7FF",
          300: "#DFC2FF",
          400: "#D4ADFF",
          500: "#C898FF",
          600: "#A153F2",
          700: "#8B35D4",
          800: "#7527B6",
          900: "#5F1A99",
          950: "#4B0D80",
        },

        // Highlight color mapping
        highlight: {
          DEFAULT: "#3FDAF9",
          50: "#F0FEFF",
          100: "#E0FDFF",
          200: "#C1FBFE",
          300: "#A2F9FE",
          400: "#83F7FE",
          500: "#64F5FE",
          600: "#3FDAF9",
          700: "#1FA0D9",
          800: "#156FA8",
          900: "#0D4477",
          950: "#063859",
        },

        // Background colors
        background: {
          DEFAULT: "#0A0E17",
          deep: "#0A0E17",
          card: "#141B2D",
          light: "#F8FAFC",
        },

        // Additional semantic colors
        foreground: "#F8FAFC",
        muted: {
          DEFAULT: "#6B7280",
          foreground: "#9CA3AF",
        },
        border: "#E5E7EB",
      },

      fontFamily: {
        sans: ["var(--font-montserrat)", "var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },

      animation: {
        "shimmer-slide": "shimmer-slide 2s infinite",
        "aurora": "aurora 3s ease-in-out infinite",
        "meteor": "meteor 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 3s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },

      keyframes: {
        "shimmer-slide": {
          "0%": {
            backgroundPosition: "-1000px 0",
          },
          "100%": {
            backgroundPosition: "1000px 0",
          },
        },
        "aurora": {
          "0%, 100%": {
            opacity: "0.5",
            transform: "translateX(0px) translateY(0px)",
          },
          "50%": {
            opacity: "1",
            transform: "translateX(100px) translateY(-50px)",
          },
        },
        "meteor": {
          "0%": {
            opacity: "1",
            transform: "rotate(215deg) translateX(0)",
          },
          "70%": {
            opacity: "1",
          },
          "100%": {
            opacity: "0",
            transform: "rotate(215deg) translateX(-500px) translateY(-500px)",
          },
        },
        "float": {
          "0%, 100%": {
            transform: "translateY(0px)",
          },
          "50%": {
            transform: "translateY(-20px)",
          },
        },
        "pulse-glow": {
          "0%, 100%": {
            boxShadow: "0 0 0 0 rgba(24, 115, 250, 0.7)",
          },
          "50%": {
            boxShadow: "0 0 0 10px rgba(24, 115, 250, 0)",
          },
        },
      },

      backgroundImage: {
        "gradient-tech": "linear-gradient(135deg, #1873FA 0%, #A153F2 100%)",
        "gradient-aurora": "linear-gradient(90deg, #0A0E17 0%, #1873FA 50%, #A153F2 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
