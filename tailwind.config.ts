import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        chat: {
          bg: "#ffffff",
          bgDark: "#1e1e1e",
          sidebar: "#f9f9f9",
          sidebarDark: "#171717",
          userBubble: "#007AFF",
          aiBubble: "#f1f1f1",
          aiBubbleDark: "#2c2c2c",
          border: "#e5e5e5",
          borderDark: "#333333",
        },
      },
    },
  },
  plugins: [],
};

export default config;
