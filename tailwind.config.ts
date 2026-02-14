import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#fdfaf5',
          100: '#f7eee1',
          200: '#f0e0c7',
          300: '#e2c5a2'
        },
        cocoa: {
          500: '#7b5a44',
          600: '#654534'
        },
        blush: {
          200: '#f3c8c0',
          300: '#e9a9a0'
        }
      },
      fontFamily: {
        serif: ['var(--font-eb-garamond)', 'serif'],
        sans: ['system-ui', 'sans-serif']
      },
      boxShadow: {
        'soft-card': '0 18px 45px rgba(50, 35, 20, 0.18)'
      }
    }
  },
  plugins: []
};

export default config;

