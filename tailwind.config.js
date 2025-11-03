/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#2563eb',
                text: '#0f172a',
                muted: '#64748b',
                bg: '#ffffff',
                surface: '#f8fafc',
            },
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
    plugins: [require('@tailwindcss/typography')],
}