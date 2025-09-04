/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220, 12%, 90%)',
        accent: 'hsl(180, 70%, 50%)',
        primary: 'hsl(220, 80%, 60%)',
        surface: 'hsl(220, 12%, 98%)',
        'text-primary': 'hsl(220, 12%, 12%)',
        'text-secondary': 'hsl(220, 12%, 30%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      spacing: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
      },
      boxShadow: {
        'card': '0 2px 6px hsla(220, 12%, 12%, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms ease-in-out',
        'slide-up': 'slideUp 200ms ease-in-out',
      },
    },
  },
  plugins: [],
}
