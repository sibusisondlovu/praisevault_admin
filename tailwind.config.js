/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Outfit', 'sans-serif'],
            },
            colors: {
                primary: {
                    DEFAULT: '#6366F1', // Indigo 500
                    dark: '#4F46E5', // Indigo 600
                    light: '#818CF8', // Indigo 400
                },
                secondary: '#10B981',
                dark: '#111827',
                light: '#F3F4F6',
            }
        },
    },
    plugins: [],
}
