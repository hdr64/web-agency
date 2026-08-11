/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Warm-tinted near-blacks rather than flat neutral grey — gives the
        // dark theme a bespoke, "brushed graphite" quality instead of #000.
        ink: {
          950: "#08070A",
          900: "#0F0D12",
          800: "#17141C",
          700: "#211D28",
        },
        bone: "#F3EFE9", // warm off-white for primary text, not pure #fff
        fog: "#8D8894", // muted secondary text
        line: "rgba(243,239,233,0.08)",
        // Dual-tone signature accent: molten amber + deep indigo.
        amber: {
          DEFAULT: "#FF8A3D",
          soft: "#FFB27A",
        },
        indigo: {
          DEFAULT: "#5B4CFF",
          soft: "#8C7FFF",
        },
      },
      fontFamily: {
        display: ['"Clash Display"', '"General Sans"', "ui-sans-serif", "sans-serif"],
        body: ['"General Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      fontSize: {
        "display-1": ["clamp(3.25rem, 8vw, 9rem)", { lineHeight: "0.94", letterSpacing: "-0.035em" }],
        "display-2": ["clamp(2.5rem, 5.5vw, 5.5rem)", { lineHeight: "0.98", letterSpacing: "-0.03em" }],
        "display-3": ["clamp(1.75rem, 3.2vw, 3rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        glow: "0 0 120px -20px rgba(255,138,61,0.35)",
        "glow-indigo": "0 0 120px -20px rgba(91,76,255,0.35)",
      },
      transitionTimingFunction: {
        studio: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(2%, -3%, 0) scale(1.05)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        drift: "drift 18s ease-in-out infinite",
        "drift-slow": "drift 26s ease-in-out infinite reverse",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};
