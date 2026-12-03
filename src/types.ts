export const defaultAccentColor = '#1E69FF'
export const defaultSecondaryColor = '#FF9D1F'
export const defaultCustomColor = {
  accent: defaultAccentColor,
  secondary: defaultSecondaryColor,
}
export type CustomThemeColor = keyof typeof defaultCustomColor

export const themes = ['light', 'dark'] as const
export type ThemeType = (typeof themes)[number]
export const defaultTheme = 'dark'

export const isTheme = (value: unknown): value is ThemeType =>
  typeof value === 'string' && ['dark', 'light'].includes(value)

// The properties needed to generate a custom theme
export interface ThemeConfiguration {
  accentColor?: null | string
  applyExactThemeColors?: boolean
  customThemeEnabled?: boolean
  highContrast?: boolean
  secondaryColor?: null | string
  theme: ThemeType
}
