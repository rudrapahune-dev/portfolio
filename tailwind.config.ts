/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        ink: '#4A4A4A',
        stone: '#CBCBCB',
        ivory: '#FFFFE3',
        slatewash: '#6D8196',
        accent: {
          DEFAULT: 'var(--accent)',
          secondary: 'var(--accent-secondary)',
        },
        surface: {
          DEFAULT: 'var(--surface)',
          secondary: 'var(--surface-secondary)',
        },
        border: 'var(--border)',
        muted: 'var(--muted)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      animation: {
        'clip-reveal': 'clipReveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'blur-sharp': 'blurSharp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'line-draw': 'lineDraw 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
      },
      keyframes: {
        clipReveal: {
          '0%': { clipPath: 'inset(0 0 100% 0)', opacity: '0', transform: 'translateY(16px)' },
          '100%': { clipPath: 'inset(0 0 0% 0)', opacity: '1', transform: 'translateY(0)' },
        },
        blurSharp: {
          '0%': { filter: 'blur(8px)', opacity: '0', transform: 'scale(0.98)' },
          '100%': { filter: 'blur(0px)', opacity: '1', transform: 'scale(1)' },
        },
        lineDraw: {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.35' },
        },
      },
    },
  },
  plugins: [],
};
