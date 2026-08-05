import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F7F6F2",
        ink: "#1B1F2A",
        "ink-soft": "#4A5162",
        line: "#E3E1D9",
        primary: {
          DEFAULT: "#1D4E5F",
          dark: "#12333F",
          light: "#E8EEF0",
        },
        signal: {
          open: "#2F7A4F",
          closed: "#B4433A",
          soon: "#D9A441",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "6px",
        lg: "10px",
      },
    },
  },
  plugins: [],
};

export default config;
