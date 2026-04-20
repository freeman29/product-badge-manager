import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        sand: {
          50: '#faf7f2',
          100: '#f3ebdd',
          200: '#e8dbc4',
          300: '#dbc8a7',
          500: '#ae8457',
          700: '#775839',
          900: '#3f2f21',
        },
      },
      boxShadow: {
        panel: '0 24px 60px rgba(63, 47, 33, 0.12)',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui'],
        serif: ['"Fraunces"', 'ui-serif', 'Georgia'],
      },
    },
  },
  plugins: [],
} satisfies Config;
