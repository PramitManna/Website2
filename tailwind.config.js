/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                border: "hsl(var(--border))",
                input: "hsl(var(--input))",
                ring: "hsl(var(--ring))",
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                primary: {
                    DEFAULT: "#1A1A1A",
                    foreground: "#F9F8F6",
                    950: "#0D0D0D",
                    900: "#1A1A1A",
                    800: "#262626",
                    700: "#404040",
                },
                secondary: {
                    DEFAULT: "#555555",
                    foreground: "#F9F8F6",
                    start: "#2D4F44",
                    end: "#3A6658",
                },
                accent: {
                    DEFAULT: "#2D4F44",
                    foreground: "#F9F8F6",
                    600: "#233D35",
                    500: "#2D4F44",
                    400: "#3A6658",
                    200: "#D8D4C8",
                },
                card: {
                    DEFAULT: "#F2F0EB",
                    foreground: "#1A1A1A",
                },
                neutral: {
                    50: "#F9F8F6",
                    100: "#F2F0EB",
                    200: "#E6E4DE",
                    300: "#D8D4C8",
                    800: "#262626",
                    900: "#1A1A1A",
                },
            },
            borderRadius: {
                lg: "var(--radius)",
                md: "calc(var(--radius) - 2px)",
                sm: "calc(var(--radius) - 4px)",
            },
            fontFamily: {
                sans: ["var(--font-dm-sans)", "sans-serif"],
                heading: ["var(--font-fraunces)", "serif"],
            },
        },
    },
    plugins: [],
};
