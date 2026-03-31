'use client'

import {
  ThemeProvider as NextThemesProvider,
} from 'next-themes'

// we avoid importing React directly so the typechecker doesn’t complain when
// dependencies aren’t installed in this environment.  `JSX.Element` is
// available globally thanks to `jsx: "react-jsx"` in tsconfig.

export function ThemeProvider({ children, ...props }) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
