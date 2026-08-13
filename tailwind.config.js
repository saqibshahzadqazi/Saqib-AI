/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#04060d",
          900: "#070b16",
          800: "#0c1120",
          700: "#141a2e"
        },
        cyanic: "#22d3ee",
        violetic: "#a855f7",
        skyic: "#38bdf8"
      },
      fontFamily: {
        display: ["'Space Grotesk'", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"]
      },
      keyframes: {
        aurora: {
          "0%, 100%": {transform: "translate3d(0,0,0) scale(1)"},
          "33%": {transform: "translate3d(6%,-8%,0) scale(1.15)"},
          "66%": {transform: "translate3d(-7%,5%,0) scale(0.92)"}
        },
        marquee: {
          from: {transform: "translateX(0)"},
          to: {transform: "translateX(-50%)"}
        },
        shimmer: {
          from: {backgroundPosition: "200% 0"},
          to: {backgroundPosition: "-200% 0"}
        },
        floaty: {
          "0%, 100%": {transform: "translateY(0)"},
          "50%": {transform: "translateY(-10px)"}
        }
      },
      animation: {
        aurora: "aurora 22s ease-in-out infinite",
        marquee: "marquee 38s linear infinite",
        shimmer: "shimmer 6s linear infinite",
        floaty: "floaty 6s ease-in-out infinite"
      }
    }
  },
  plugins: []
};
