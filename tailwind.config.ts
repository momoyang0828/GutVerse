import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#1d211f",
        moss: "#557264",
        mint: "#dceee2",
        coral: "#d76f56",
        butter: "#f4d35e",
        paper: "#f8faf7",
        mist: "#eef4f7"
      },
      boxShadow: {
        soft: "0 24px 80px rgba(31, 35, 32, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
