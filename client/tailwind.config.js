/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Flow — primario
        flow: {
          50:  '#E9F7F4',
          100: '#CDEEE7',
          200: '#9FDDD2',
          300: '#66C7B7',
          400: '#34BFAE',
          500: '#16A394',
          600: '#0F8B7E',
          700: '#0C6F65',
          800: '#0B574F',
          900: '#0A3D38',
          DEFAULT: '#0F8B7E',
        },
        // Spark — accento caldo
        spark: {
          50:  '#FDEDE6',
          100: '#FBD5C6',
          300: '#F8A685',
          500: '#F26B3F',
          600: '#E0552E',
          700: '#BC4222',
          DEFAULT: '#F26B3F',
        },
        // Ink — neutri (tematizzabili via CSS variables)
        ink: {
          950: 'rgb(var(--ink-950) / <alpha-value>)',
          900: 'rgb(var(--ink-900) / <alpha-value>)',
          800: 'rgb(var(--ink-800) / <alpha-value>)',
          700: 'rgb(var(--ink-700) / <alpha-value>)',
          600: 'rgb(var(--ink-600) / <alpha-value>)',
          500: 'rgb(var(--ink-500) / <alpha-value>)',
          400: 'rgb(var(--ink-400) / <alpha-value>)',
          300: 'rgb(var(--ink-300) / <alpha-value>)',
          200: 'rgb(var(--ink-200) / <alpha-value>)',
          100: 'rgb(var(--ink-100) / <alpha-value>)',
          50:  'rgb(var(--ink-50)  / <alpha-value>)',
        },
        paper: 'rgb(var(--paper) / <alpha-value>)',
        white: 'rgb(var(--white) / <alpha-value>)',
        // Semantici
        success: '#2E9E5B',
        warning: '#E8A13A',
        danger:  '#DB4F44',
        info:    '#0F8B7E',
      },
      fontFamily: {
        display: ['Schibsted Grotesk', 'system-ui', 'sans-serif'],
        sans:    ['Hanken Grotesk', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        display:  ['56px', { lineHeight: '1.04', letterSpacing: '-0.025em' }],
        h1:       ['40px', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
        h2:       ['30px', { lineHeight: '1.15', letterSpacing: '-0.015em' }],
        h3:       ['23px', { lineHeight: '1.25', letterSpacing: '-0.01em' }],
        'body-lg':['17px', { lineHeight: '1.6' }],
        body:     ['15px', { lineHeight: '1.6' }],
        sm:       ['13px', { lineHeight: '1.5' }],
        overline: ['11px', { lineHeight: '1', letterSpacing: '0.16em' }],
      },
      borderRadius: {
        xs: '6px',
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
        full: '999px',
      },
      boxShadow: {
        xs: '0 1px 2px rgba(33,31,26,0.06)',
        sm: '0 2px 6px rgba(33,31,26,0.08)',
        md: '0 6px 20px -6px rgba(33,31,26,0.12)',
        lg: '0 18px 44px -12px rgba(33,31,26,0.20)',
        focus: '0 0 0 3px rgba(15,139,126,0.28)',
      },
      transitionTimingFunction: {
        sf: 'cubic-bezier(.2,.8,.2,1)',
      },
    },
  },
  plugins: [],
}
