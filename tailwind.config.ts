import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      screens: {
        'duo': '720px', // Custom for Surface Duo (spanned)
      },
      fontFamily: {
        'kalnia':['Merriweather', 'serif'],
        'kalnia2':['Libre Baskerville', 'serif'],
        'kalnia3':['Permanent Marker', 'cursive'],
        'kalnia4':['Josefin Sans', 'sans-serif'],
        'kalnia5':['Fjalla One', 'sans-serif'],
        'spectral':['Spectral SC', 'serif'],
        'fjalla':['Fjalla One', 'serif'],
        'fjala':['Fjalla One', 'serif'],

      }
    },
  },
  plugins: [require("@tailwindcss/aspect-ratio")],
};
export default config;
