import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#264B5F",
        sky: "#4399B4",
        cocoa: "#4B2224",
        clay: "#7A3E27",
        sand: "#F7D6B5",
        cream: "#FDF4E8",
        sun: "#F6C333",
      },
      fontFamily: {
        display: ["var(--font-fredoka)", "ui-rounded", "system-ui", "sans-serif"],
        sans: ["var(--font-nunito)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
