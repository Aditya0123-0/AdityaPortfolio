export default {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#020617",
          900: "#0F172A",
          800: "#1E293B"
        },
        brand: {
          500: "#4F46E5",
          600: "#4338CA",
          700: "#3730A3",
          400: "#60A5FA"
        },
        text: {
          primary: "#F8FAFC",
          secondary: "#CBD5E1",
          muted: "#94A3B8"
        }
      },
      fontFamily: {
        display: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      fontSize: {
        xs: ["0.75rem", { lineHeight: "1.25rem" }],
        sm: ["0.875rem", { lineHeight: "1.5rem" }],
        base: ["1rem", { lineHeight: "1.75rem" }],
        lg: ["1.125rem", { lineHeight: "1.875rem" }],
        xl: ["1.25rem", { lineHeight: "1.75rem" }],
        "2xl": ["1.5rem", { lineHeight: "2rem" }],
        "3xl": ["1.875rem", { lineHeight: "2.375rem" }],
        "4xl": ["2.25rem", { lineHeight: "2.75rem" }],
        "5xl": ["3rem", { lineHeight: "3.5rem" }],
        "6xl": ["3.75rem", { lineHeight: "4.25rem" }]
      },
      spacing: {
        18: "4.5rem"
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(79,70,229,.35), 0 20px 80px rgba(15,23,42,.45)",
        soft: "0 10px 30px rgba(2,6,23,0.2)"
      },
      backgroundImage: {
        "grid-radial": "radial-gradient(circle at 1px 1px, rgba(148,163,184,0.18) 1px, transparent 0)"
      },
      animation: {
        fadeIn: "fadeIn 220ms cubic-bezier(0.2, 0.8, 0.2, 1)",
        slideUp: "slideUp 320ms cubic-bezier(0.16, 1, 0.3, 1)"
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" }
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      }
    }
  },
  plugins: []
};
