import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily:{
        sans:["Noto Sans KR","sans-serif"],
      },
      colors:{
        primary: {
          50: "#eff6ff",
          100: "#dbeafe",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
        },
        danger: {
          50: "#fef2f2",
          100: "#fee2e2",
          500: "#ef4444",
          600: "#dc2626",
          700: "#b91c1c",
        },
        // 프론트(공개 화면) 브랜드 컬러 - IGO_Front_Desgin.html 기준
        igo: {
          50: "#f0f7ff",
          100: "#e0effe",
          600: "#1d4ed8",
          700: "#1e40af",
          800: "#1e3a8a",
          900: "#0f172a",
          navy: "#0f172a",
        },
      },
    },
  },
  plugins: [],
};

export default config;
