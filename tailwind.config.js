module.exports = { 
    content: ["./src/**/*.{js,jsx,ts,tsx}"],
    theme: {
      extend: {
        colors: {
          'dark-blue': '#1a365d',
          'blue-900': '#2d3748',
        },
        animation: {
          'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        },
        fontFamily: {
          playfair: ['Playfair Display', 'serif'],
        },
      },
    },
    plugins: [],
  }
  