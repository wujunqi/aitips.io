// @ts-check
const { fontFamily } = require('tailwindcss/defaultTheme')
const colors = require('tailwindcss/colors')

/** @type {import("tailwindcss/types").Config } */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,tsx}',
    './components/**/*.{js,ts,tsx}',
    './layouts/**/*.{js,ts,tsx}',
    './data/**/*.mdx',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      keyframes: {
        wiggle: {
          '0%': { transform: 'rotate(0deg)' },
          '50%': { transform: 'rotate(180deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'music-bar-1': {
          '0%, 100%': { height: '0%' },
          '50%': { height: '70%' },
        },
        'music-bar-2': {
          '0%, 100%': { height: '50%' },
          '25%': { height: '0%' },
          '75%': { height: '100%' },
        },
        'music-bar-3': {
          '0%, 100%': { height: '70%' },
          '15%': { height: '100%' },
          '65%': { height: '0%' },
        },
        'music-bar-4': {
          '0%, 100%': { height: '50%' },
          '35.7%': { height: '0%' },
          '85.7%': { height: '70%' },
        },
        'scale-up': {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.18)' },
          '100%': { transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        wiggle: 'wiggle 7s linear infinite',
        'music-bar-1': 'music-bar-1 .8s linear infinite',
        'music-bar-2': 'music-bar-2 .8s linear infinite',
        'music-bar-3': 'music-bar-3 .8s linear infinite',
        'music-bar-4': 'music-bar-4 .8s linear infinite',
        'scale-up': 'scale-up 150ms ease-in-out forwards',
        float: 'float 3s ease-in-out infinite',
      },
      boxShadow: {
        demure: 'rgba(0, 0, 0, 0.3) 0 35px 60px -15px',
        'book-pages': `10px 40px 40px -10px #00000030, inset -2px 0 0 gray,
                        inset -3px 0 0 #dbdbdb, inset -4px 0 0 white, inset -5px 0 0 #dbdbdb,
                        inset -6px 0 0 white, inset -7px 0 0 #dbdbdb, inset -8px 0 0 white,
                        inset -9px 0 0 #dbdbdb`,
        mondegreen: `5px 5px rgba(0, 98, 90, 0.4),
                      10px 10px rgba(0, 98, 90, 0.3),
                      15px 15px rgba(0, 98, 90, 0.2),
                      20px 20px rgba(0, 98, 90, 0.1),
                      25px 25px rgba(0, 98, 90, 0.05)`,
      },
      lineHeight: {
        11: '2.75rem',
        12: '3rem',
        13: '3.25rem',
        14: '3.5rem',
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'Noto Sans',
          'sans-serif',
        ],
        greeting: ['var(--font-playpen-sans)'],
        mono: [
          'JetBrains Mono',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          'Liberation Mono',
          'Courier New',
          'monospace',
        ],
        cjk: [
          'Source Han Sans SC',
          'Noto Sans SC',
          'Microsoft YaHei',
          'PingFang SC',
          'Hiragino Sans GB',
          'sans-serif',
        ],
      },
      colors: {
        primary: colors.gray,
        dark: '#1a1a1a',
        spotify: '#1DB954',
        goodreads: '#372213',
        facebook: '#1877f2',
        twitter: '#0f1419',
        linkedin: '#0077B5',
        'solarized-light': '#fdf6e3',
        'github-dark-dimmed': '#22272e',
        'code-block': '#36313d',
      },
      width: {
        4.5: '1.125rem',
        5.5: '1.375rem',
      },
      height: {
        4.5: '1.125rem',
        5.5: '1.375rem',
      },
      spacing: {
        15: '3.75rem',
      },
      zIndex: {
        60: '60',
        70: '70',
        80: '80',
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            maxWidth: '65ch',
            color: theme('colors.gray.700'),
            lineHeight: 1.75,
            '--tw-prose-headings': theme('colors.gray.900'),
            '--tw-prose-body': theme('colors.gray.700'),
            a: {
              color: theme('colors.gray.700'),
              'text-underline-offset': '3px',
              'text-decoration-thickness': '1px',
              '&:hover': {
                color: `${theme('colors.gray.900')}`,
              },
              code: { color: theme('colors.gray.700') },
            },
            'h1,h2,h3,h4,h5,h6': {
              fontWeight: '600',
              letterSpacing: '-0.025em',
              lineHeight: 1.4,
            },
            h1: {
              fontWeight: '700',
              fontSize: '2.25rem',
            },
            h2: {
              fontWeight: '600',
              fontSize: '1.75rem',
            },
            h3: {
              fontSize: '1.375rem',
            },
            h4: {
              fontSize: '1.25rem',
            },
            'p, li': {
              marginTop: '0.75rem',
              marginBottom: '0.75rem',
            },
            code: {
              fontWeight: '500',
              borderRadius: '0.375rem',
              padding: '0.25rem 0.5rem',
              backgroundColor: theme('colors.gray.100'),
              color: theme('colors.gray.700'),
              fontSize: '0.875rem',
            },
          },
        },
        lg: {
          css: {
            figure: {
              marginTop: 0,
            },
            pre: {
              margin: 0,
              borderRadius: 0,
              code: {
                fontSize: '0.95em',
              },
            },
          },
        },
        invert: {
          css: {
            color: theme('colors.gray.300'),
            '--tw-prose-headings': theme('colors.gray.100'),
            '--tw-prose-body': theme('colors.gray.300'),
            a: {
              color: theme('colors.gray.400'),
              '&:hover': {
                color: `${theme('colors.gray.300')}`,
              },
              code: { color: theme('colors.gray.400') },
            },
            code: {
              backgroundColor: theme('colors.gray.800'),
              color: theme('colors.gray.300'),
            },
          },
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
}
