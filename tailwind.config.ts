import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      letterSpacing: {
        editorial: "0.28em"
      },
      screens: {
        xs: "480px"
      }
    }
  },
  plugins: []
};

export default config;
