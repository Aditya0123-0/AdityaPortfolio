export default {
    content: ["./index.html", "./src/**/*.{ts,tsx}"],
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
                    secondary: "#CBD5E1"
                }
            },
            fontFamily: {
                display: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
                body: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
            },
            boxShadow: {
                glow: "0 0 0 1px rgba(79,70,229,.35), 0 20px 80px rgba(15,23,42,.45)"
            },
            backgroundImage: {
                "grid-radial": "radial-gradient(circle at 1px 1px, rgba(148,163,184,0.18) 1px, transparent 0)"
            }
        }
    },
    plugins: []
};
