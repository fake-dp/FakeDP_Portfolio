import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

// 04-design-system 토큰을 그대로 이식. 라이트 온리(04-3-6).
// shadcn 시맨틱 토큰은 CSS 변수(globals.css :root)로, 04 커스텀 토큰은 직접 HEX로.
const config: Config = {
  darkMode: ["class"], // 다크 미채택(04-3-6). shadcn 호환용 선언만 유지.
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./features/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "20px", md: "32px", lg: "48px" },
      screens: { "2xl": "1200px" }, // 컨테이너 상한 1200px 고정(04-11)
    },
    extend: {
      colors: {
        // --- shadcn 시맨틱(변수 구동) ---
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          hover: "#1D4ED8", // 시그널 블루 hover(짙은 블루)
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // --- 04 커스텀 디자인 토큰(직접 HEX, 04-3-2/3-3/3-4) ---
        surface: "#FAFAFA",
        "surface-sunken": "#F5F5F5",
        "border-strong": "#D4D4D4",
        neutral: {
          50: "#FAFAFA",
          100: "#F5F5F5",
          200: "#EAEAEA",
          300: "#D4D4D4",
          400: "#A3A3A3",
          500: "#737373",
          600: "#525252",
          700: "#404040",
          800: "#262626",
          900: "#111111",
        },
        success: { DEFAULT: "#1A7F52", fg: "#0F5C3A", subtle: "#ECF7F1" },
        warning: { DEFAULT: "#B4690E", fg: "#8A4F09", subtle: "#FDF6EC" },
        error: { DEFAULT: "#C6362E", fg: "#9B2820", subtle: "#FBECEB" },
        info: { DEFAULT: "#2563EB", fg: "#1D4ED8", subtle: "#EEF3FE" },
      },
      fontFamily: {
        sans: [
          "var(--font-pretendard)",
          "-apple-system",
          "BlinkMacSystemFont",
          "Apple SD Gothic Neo",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "sans-serif",
        ],
      },
      // 타입 스케일(04-4-2) — 데스크톱 기준값. 모바일은 컴포넌트에서 반응형 클래스로.
      // 한글 최적화: 음수 자간 완화(정사각 한글은 라틴처럼 좁히면 뭉개짐),
      // 큰 헤딩 행간을 소폭 여유 있게(한글 여러 줄 가독성).
      fontSize: {
        display: ["64px", { lineHeight: "1.16", letterSpacing: "-0.02em", fontWeight: "700" }],
        h1: ["48px", { lineHeight: "1.2", letterSpacing: "-0.018em", fontWeight: "700" }],
        h2: ["36px", { lineHeight: "1.25", letterSpacing: "-0.014em", fontWeight: "600" }],
        h3: ["24px", { lineHeight: "1.35", letterSpacing: "-0.01em", fontWeight: "600" }],
        h4: ["20px", { lineHeight: "1.45", letterSpacing: "-0.006em", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "1.7", letterSpacing: "0" }],
        body: ["16px", { lineHeight: "1.7" }],
        "body-sm": ["14px", { lineHeight: "1.65" }],
        caption: ["13px", { lineHeight: "1.5", letterSpacing: "0.01em", fontWeight: "500" }],
        overline: ["12px", { lineHeight: "1.4", letterSpacing: "0.08em", fontWeight: "600" }],
      },
      borderRadius: {
        lg: "var(--radius)", // 16px (버튼/입력, 04-7/8)
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 6px)",
        card: "20px", // 카드(04-6-1)
      },
      maxWidth: {
        prose: "720px", // 서사·FAQ 텍스트 컬럼(04-5-1)
      },
      transitionTimingFunction: {
        "out-soft": "cubic-bezier(0.22, 1, 0.36, 1)", // 04-12-1 스크롤 등장
        snappy: "cubic-bezier(0.4, 0, 0.2, 1)", // 04-12-1 마이크로
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.22s cubic-bezier(0.22,1,0.36,1)",
        "accordion-up": "accordion-up 0.22s cubic-bezier(0.22,1,0.36,1)",
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;
