import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        carbon: "#08090a",
        ember: "#e13b36",
      },
    },
  },
  plugins: [],
};

export default config;
