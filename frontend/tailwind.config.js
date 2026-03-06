/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                medical: {
                    blue: '#1E40AF',
                    light: '#DBEAFE',
                    accent: '#3B82F6',
                    dark: '#1E3A8A'
                }
            }
        },
    },
    plugins: [],
}
