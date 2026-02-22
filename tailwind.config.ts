import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: "#30587F",
                    dark: "#1E3D57",
                    light: "#4A7FA3",
                },
                gray: {
                    dark: "#1A1A1A",
                    mid: "#4A4A4A",
                    light: "#E8EDF2",
                },
                success: "#2E7D52",
                warning: "#B8860B",
                error: "#C0392B",
            },
            fontFamily: {
                heading: ["var(--font-montserrat)", "sans-serif"],
                body: ["var(--font-inter)", "sans-serif"],
            },
            // Using standard Tailwind breakpoints: sm(640px), md(768px), lg(1024px), xl(1280px)
            animation: {
                "fade-in": "fadeIn 0.8s ease-out forwards",
                "slide-up": "slideUp 0.6s ease-out forwards",
                "float": "float 6s ease-in-out infinite",
                "pulse-glow": "pulseGlow 2s ease-in-out infinite",
                "count-up": "countUp 2s ease-out forwards",
            },
            keyframes: {
                fadeIn: {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
                slideUp: {
                    "0%": { opacity: "0", transform: "translateY(30px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                float: {
                    "0%, 100%": { transform: "translateY(0px)" },
                    "50%": { transform: "translateY(-10px)" },
                },
                pulseGlow: {
                    "0%, 100%": { boxShadow: "0 0 20px rgba(48, 88, 127, 0.3)" },
                    "50%": { boxShadow: "0 0 40px rgba(48, 88, 127, 0.6)" },
                },
                countUp: {
                    "0%": { opacity: "0", transform: "scale(0.5)" },
                    "100%": { opacity: "1", transform: "scale(1)" },
                },
            },
            backgroundImage: {
                "hero-gradient":
                    "linear-gradient(135deg, rgba(0,0,0,0.9) 0%, rgba(30,61,87,0.8) 50%, rgba(48,88,127,0.6) 100%)",
                "section-gradient":
                    "linear-gradient(180deg, #0a0a0a 0%, #111827 50%, #0a0a0a 100%)",
                "card-gradient":
                    "linear-gradient(135deg, rgba(48,88,127,0.15) 0%, rgba(26,26,26,0.8) 100%)",
                "glass":
                    "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
            },
        },
    },
    plugins: [],
};
export default config;
