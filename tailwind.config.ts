import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'DM Sans'", "system-ui", "sans-serif"],
        display: ["'Fraunces'", "Georgia", "serif"],
      },
      colors: {
        brand: {
          navy:   "#0F2044",
          blue:   "#1A3A6B",
          gold:   "#E8A000",
          light:  "#EDF2FA",
        },
        party: {
          spd: "#E3000F",
          cdu: "#161C2A",
          gru: "#46962B",
          fdp: "#D4A800",
          afd: "#009EE0",
          lnk: "#BE3075",
          bsw: "#7B2D9B",
        }
      },
      animation: {
        "slide-up":    "slideUp 0.3s ease-out",
        "pop":         "pop 0.2s cubic-bezier(0.34,1.56,0.64,1)",
        "shake":       "shake 0.4s ease",
        "pulse-once":  "pulseOnce 0.4s ease",
        "fade-in":     "fadeIn 0.25s ease",
      },
      keyframes: {
        slideUp:    { from: { opacity: "0", transform: "translateY(16px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        pop:        { from: { transform: "scale(0.85)", opacity: "0" }, to: { transform: "scale(1)", opacity: "1" } },
        shake:      { "0%,100%": { transform: "translateX(0)" }, "20%,60%": { transform: "translateX(-6px)" }, "40%,80%": { transform: "translateX(6px)" } },
        pulseOnce:  { "0%,100%": { transform: "scale(1)" }, "50%": { transform: "scale(1.08)" } },
        fadeIn:     { from: { opacity: "0" }, to: { opacity: "1" } },
      }
    },
  },
  plugins: [],
};
export default config;
