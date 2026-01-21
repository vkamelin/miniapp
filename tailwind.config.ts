// @ts-ignore
import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
    content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
    theme: {
        extend: {
            fonts: {
                sans: ['Inter', 'sans-serif'],
                serif: ['Martian Mono', 'monospace'],
            },
            colors: {
                primary: '#FD7925',
            },
        },
    },
    plugins: [],
}
