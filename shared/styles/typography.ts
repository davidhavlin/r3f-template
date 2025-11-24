import type { CSSProperties } from 'react'

const fonts = {
  mono: '--next-font-mono', // this should be the variable name defined in fonts.ts
} as const

const typography: TypeStyles = {
  'test-mono': {
    'font-family': `var(${fonts.mono})`,
    'font-style': 'normal',
    'font-weight': 400,
    'line-height': '90%',
    'letter-spacing': '0em',
    'font-size': { mobile: 20, desktop: 24 },
  },
  'heading-1': {
    'font-family': `var(${fonts.mono})`,
    'font-style': 'normal',
    'font-weight': 700,
    'line-height': '120%',
    'letter-spacing': '-0.1em',
    'font-size': 42,
  },
  'heading-3': {
    'font-family': `var(${fonts.mono})`,
    'font-style': 'normal',
    'font-weight': 700,
    'line-height': '120%',
    'letter-spacing': '-0.1em',
    'font-size': 24,
  },
  'body-md': {
    'font-family': `var(${fonts.mono})`,
    'font-style': 'normal',
    'font-weight': 500,
    'line-height': '1.2',
    'letter-spacing': '-0.1em',
    'font-size': 18,
  },
} as const

export { fonts, typography }

// UTIL TYPES
type TypeStyles = Record<
  string,
  {
    'font-family': string
    'font-style': CSSProperties['fontStyle']
    'font-weight': CSSProperties['fontWeight']
    'line-height':
      | `${number}%`
      | { mobile: `${number}%`; desktop: `${number}%` }
    'letter-spacing':
      | `${number}em`
      | { mobile: `${number}em`; desktop: `${number}em` }
    'font-feature-settings'?: string
    'font-size': number | { mobile: number; desktop: number }
  }
>
