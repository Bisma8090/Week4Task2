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
        primary: "#5ca5a5",
        background: "#f0fafb",
        filter: "#effafa",
        dark: "#2b3939",
        grayish: "#7c8e8e",
      },
    },
  },
  plugins: [],
};
export default config;