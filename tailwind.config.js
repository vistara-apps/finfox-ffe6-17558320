module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        background: 'hsl(220 20% 15%)',
        text: 'hsl(220 10% 95%)',
        accent: 'hsl(160 70% 50%)',
        primary: 'hsl(240 80% 60%)',
        success: 'hsl(140 70% 50%)',
        surface: 'hsl(220 20% 20%)',
        warning: 'hsl(40 80% 60%)',
      },
      spacing: {
        sm: '8px',
        md: '12px',
        lg: '20px',
        xl: '32px',
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '16px',
        xl: '24px',
      },
      boxShadow: {
        card: '0 8px 24px hsla(220, 20%, 5%, 0.12)',
        modal: '0 20px 40px hsla(220, 20%, 5%, 0.2)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 250ms cubic-bezier(0.22,1,0.36,1)',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.22,1,0.36,1)',
      },
      transitionDuration: {
        'fast': '150ms',
        'base': '250ms',
        'slow': '400ms',
      },
    },
  },
  plugins: [],
}
