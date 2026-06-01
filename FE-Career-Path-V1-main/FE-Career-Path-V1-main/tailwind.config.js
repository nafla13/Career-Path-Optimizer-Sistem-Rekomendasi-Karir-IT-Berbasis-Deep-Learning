import typography from '@tailwindcss/typography'

export default {
  content: ["./index.html","./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"DM Serif Display"', 'serif'],
        body:    ['"DM Sans"', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        brand: { 50:'#eff6ff',100:'#dbeafe',400:'#60a5fa',500:'#3b82f6',700:'#1d4ed8',800:'#1e40af',900:'#1e3a8a' }
      },
      backdropBlur: {
        xs:'2px', '2xl':'40px', '3xl':'64px'
      },
      boxShadow: {
        'glass':'0 8px 32px rgba(0,0,0,0.08)',
        'glass-lg':'0 16px 48px rgba(0,0,0,0.12)',
        'blue-glow':'0 0 30px rgba(29,78,216,0.25)',
        'blue-glow-lg':'0 0 50px rgba(29,78,216,0.4)',
      }
    },
  },
  plugins: [typography],
}
