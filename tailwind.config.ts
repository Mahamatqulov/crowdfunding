import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        blenda: ["Blenda Script", "cursive"], // Название для использования в классах
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: "#007786",
        secondary: "#ff6b35",
      },
      screens: {
        xs: "320px",
        sm: "640px",
        md: "768px",
        mg: "820px",
        lg: "1024px",
        lgp: "1080px",
        xl: "1280px",
        "2xl": "1536px",
      },
    },
  },
  plugins: [],
};

export default config;
