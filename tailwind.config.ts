import type { Config } from 'tailwindcss';
import typography from '@tailwindcss/typography';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './data/**/*.{ts,tsx}'],
  theme: { extend: { colors: { paper: '#FAF9F6', ink: '#202020', muted: '#66645F', orange: '#E99055', navy: '#26374A', line: '#E8E5DF' }, fontFamily: { sans: ['var(--font-inter)', 'Arial', 'sans-serif'], serif: ['var(--font-dm-serif)', 'Georgia', 'serif'] }, maxWidth: { site: '1180px' } } },
  plugins: [typography]
};
export default config;
