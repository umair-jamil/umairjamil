/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['var(--font-delight)', 'system-ui'],
            },
            fontWeight: {
                normal: '400',
                medium: '500',
                bold: '700',
            },

        },
    },
    plugins: [],
}