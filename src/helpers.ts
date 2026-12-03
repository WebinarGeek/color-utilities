import type { ThemeType } from './types.ts'

export const getOppositeTheme = (theme: ThemeType): ThemeType =>
  theme === 'light' ? 'dark' : 'light'

export const isValidHexColor = (
  value: null | string | undefined,
): value is string =>
  typeof value === 'string' && value.length === 7 && value.startsWith('#')
