import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#fffaf0',
        linen: '#f5eadc',
        champagne: '#f7dfb4',
        gold: '#c49a4a',
        clay: '#b88b68',
        graphite: '#34312d'
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        sans: ['var(--font-sans)', 'sans-serif']
      },
      boxShadow: {
        luxury: '0 30px 90px rgba(115, 88, 48, 0.18)',
        glow: '0 0 45px rgba(196, 154, 74, 0.24)'
      },
      backgroundImage: {
        'radial-luxury': 'radial-gradient(circle at 20% 20%, rgba(247, 223, 180, 0.48), transparent 35%), radial-gradient(circle at 80% 0%, rgba(255, 255, 255, 0.95), transparent 32%), linear-gradient(135deg, #fffaf0 0%, #ffffff 48%, #f5eadc 100%)'
      }
    }
  },
  plugins: []
};

export default config;
