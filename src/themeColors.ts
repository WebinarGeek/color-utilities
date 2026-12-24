import {
  argbFromHex,
  Blend,
  DynamicColor,
  Hct,
  hexFromArgb,
  TonalPalette,
} from '@material/material-color-utilities'
import defaultThemes from './default-themes.json' with { type: 'json' }
import { getOppositeTheme } from './helpers.ts'
import { generateMaterialTheme } from './materialTheme.ts'
import {
  defaultAccentColor,
  defaultSecondaryColor,
  type ThemeConfiguration,
  type ThemeType,
} from './types.ts'

export type ColorToken = keyof typeof defaultThemes.light

// Values are hex colors, for example '#0053d9'
export type ThemeColors = Record<ColorToken, string> & {
  // Only the default high contrast themes have this color
  'primary-opposite'?: string
}

// Contrast of the text on an exact brand color
const ON_COLOR_CONTRAST_RATIO = 13

// How much of the primary color is mixed into the surface for `surface-6`
const SURFACE_6_TINT = 0.16

/**
 * Generates the text color for an exact brand color. Material generates the
 * text color for all other colors.
 */
const getOnColor = (argb: number) => {
  const foregroundTone = DynamicColor.foregroundTone(
    Hct.fromInt(argb).tone,
    ON_COLOR_CONTRAST_RATIO,
  )
  return TonalPalette.fromInt(argb).tone(foregroundTone)
}

export const getDefaultThemeColors = ({
  highContrast = false,
  theme,
}: {
  highContrast?: boolean
  theme: ThemeType
}): ThemeColors => ({
  ...defaultThemes[highContrast ? (`${theme}HighContrast` as const) : theme],
})

export const getCustomThemeColors = ({
  accentColor,
  applyExactThemeColors = false,
  highContrast = false,
  secondaryColor,
  theme,
}: {
  accentColor: string
  applyExactThemeColors?: boolean
  highContrast?: boolean
  secondaryColor: string
  theme: ThemeType
}): ThemeColors => {
  const { customColors, schemes } = generateMaterialTheme({
    accentColor,
    highContrast,
    secondaryColor,
  })
  const scheme = schemes[theme]
  const oppositeTheme = getOppositeTheme(theme)
  const oppositeScheme = schemes[oppositeTheme]
  // Our products call this color "secondary". It is "tertiary" in Material.
  const [tertiary, warning, success] = customColors

  // Exact brand colors can fail the contrast rules, so high contrast wins
  const useExactColors = applyExactThemeColors && !highContrast
  const accent = argbFromHex(accentColor)
  const secondary = argbFromHex(secondaryColor)

  const colors: Record<ColorToken, number> = {
    contrast: argbFromHex(defaultThemes[theme].contrast),
    'contrast-inverse': argbFromHex(defaultThemes[theme]['contrast-inverse']),
    error: scheme.error,
    'error-container': scheme.errorContainer,

    'error-opposite': oppositeScheme.error,
    // Material has no text color for inversePrimary. It is the primary color
    // of the opposite theme, so the text color of that theme fits.
    'inverse-on-primary': oppositeScheme.onPrimary,
    'inverse-on-surface': scheme.inverseOnSurface,
    'inverse-primary': scheme.inversePrimary,

    'inverse-surface': scheme.inverseSurface,
    'on-error': scheme.onError,
    'on-error-container': scheme.onErrorContainer,
    'on-error-opposite': oppositeScheme.onError,

    'on-primary': useExactColors ? getOnColor(accent) : scheme.onPrimary,
    'on-primary-container': scheme.onPrimaryContainer,
    'on-secondary': scheme.onSecondary,
    'on-secondary-container': scheme.onSecondaryContainer,
    'on-success': success[theme].onColor,
    'on-success-container': success[theme].onColorContainer,

    'on-success-opposite': success[oppositeTheme].onColor,
    'on-surface': scheme.onSurface,
    'on-surface-variant': scheme.onSurfaceVariant,
    'on-tertiary': useExactColors
      ? getOnColor(secondary)
      : tertiary[theme].onColor,
    'on-tertiary-container': tertiary[theme].onColorContainer,
    'on-warning': warning[theme].onColor,
    'on-warning-container': warning[theme].onColorContainer,
    'on-warning-opposite': warning[oppositeTheme].onColor,
    outline: scheme.outline,
    'outline-variant': scheme.outlineVariant,

    primary: useExactColors ? accent : scheme.primary,
    'primary-container': scheme.primaryContainer,

    scrim: argbFromHex(defaultThemes[theme].scrim),
    secondary: scheme.secondary,
    'secondary-container': scheme.secondaryContainer,
    shadow: argbFromHex(defaultThemes[theme].shadow),
    success: success[theme].color,
    'success-container': success[theme].colorContainer,

    'success-opposite': success[oppositeTheme].color,
    surface: scheme.surface,
    'surface-6': Blend.cam16Ucs(scheme.surface, scheme.primary, SURFACE_6_TINT),
    'surface-container': scheme.surfaceContainer,
    'surface-container-high': scheme.surfaceContainerHigh,
    'surface-container-highest': scheme.surfaceContainerHighest,

    'surface-container-low': scheme.surfaceContainerLow,
    'surface-container-lowest': scheme.surfaceContainerLowest,
    'surface-variant': scheme.surfaceVariant,
    tertiary: useExactColors ? secondary : tertiary[theme].color,

    'tertiary-container': tertiary[theme].colorContainer,
    warning: warning[theme].color,
    'warning-container': warning[theme].colorContainer,
    'warning-opposite': warning[oppositeTheme].color,
  }

  return Object.fromEntries(
    Object.entries(colors).map(([token, argb]) => [token, hexFromArgb(argb)]),
  ) as ThemeColors
}

/** Returns the default or the custom theme, based on the theme settings */
export const getThemeColors = ({
  accentColor,
  applyExactThemeColors,
  customThemeEnabled = false,
  highContrast,
  secondaryColor,
  theme,
}: ThemeConfiguration): ThemeColors =>
  customThemeEnabled
    ? getCustomThemeColors({
        accentColor: accentColor ?? defaultAccentColor,
        applyExactThemeColors,
        highContrast,
        secondaryColor: secondaryColor ?? defaultSecondaryColor,
        theme,
      })
    : getDefaultThemeColors({ highContrast, theme })
