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
        background: "var(--background)",
        foreground: "var(--foreground)",
        coffee: {
          900: "#120E0B", // Deep Espresso
          800: "#2C1E16", // Dark Roast
          700: "#4A3B32", // Medium Roast
          500: "#8C7A6B", // Latte
        },
        cream: {
          100: "#FFFDF9", // Vanilla Cream
          200: "#FAEDCD", // Warm Cream
          300: "#D4A373", // Mocha Accent
        }
      },
      animation: {
        'bounce-slow': 'bounce-slow 3s infinite',
      },
      keyframes: {
        'bounce-slow': {
          '0%, 100%': { transform: 'translateY(-5%)' },
          '50%': { transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
};
export default config;
