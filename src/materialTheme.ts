import {
  argbFromHex,
  CorePalette,
  DynamicScheme,
  Hct,
  labFromArgb,
  TonalPalette,
  Variant,
} from '@material/material-color-utilities'
import type { ThemeType } from './types.ts'

export interface ColorGroup {
  color: number
  colorContainer: number
  onColor: number
  onColorContainer: number
}

export type CustomColorTones = Record<ThemeType, ColorGroup>

export interface MaterialTheme {
  // The secondary, warning and success color, in this order
  customColors: CustomColorTones[]
  schemes: Record<ThemeType, DynamicScheme>
}

const warningColor = '#FFD51F'
const successColor = '#70804F'

// Brand colors at least this colorful keep the normal theme colors
const FULL_THEME_COLORFULNESS = 10

/**
 * How colorful a color is: 0 for black, white and every gray, about 100 for
 * bright colors. This is the chroma in the Lab color space, which is 0 for
 * every gray. The chroma in HCT, used by the rest of this file, is not.
 */
const colorfulness = (argb: number) => {
  const [, greenToRed, blueToYellow] = labFromArgb(argb)
  return Math.hypot(greenToRed, blueToYellow)
}

/**
 * Material makes every theme colorful, also for a gray brand color: black
 * gives a pink theme and white gives a teal theme. So the closer the brand
 * color is to gray, the less color the theme gets. Gray gives a gray theme.
 */
const palettesFor = (argb: number): CorePalette => {
  const palettes = CorePalette.of(argb)
  const brandColorfulness = colorfulness(argb)
  if (brandColorfulness >= FULL_THEME_COLORFULNESS) return palettes

  // The part of the normal theme color to keep: 0 for gray, up to 1 for a
  // brand color that is colorful enough
  const colorShare = brandColorfulness / FULL_THEME_COLORFULNESS
  const withLessColor = (palette: TonalPalette) =>
    TonalPalette.fromHueAndChroma(palette.hue, palette.chroma * colorShare)
  return {
    a1: withLessColor(palettes.a1),
    a2: withLessColor(palettes.a2),
    a3: withLessColor(palettes.a3),
    error: palettes.error,
    n1: withLessColor(palettes.n1),
    n2: withLessColor(palettes.n2),
  }
}

/**
 * Uses the color roles of Tonal Spot with the palettes of CorePalette. This
 * keeps the colors as vibrant as the deprecated `themeFromSourceColor`.
 */
const createDynamicScheme = ({
  highContrast,
  palettes,
  source,
  theme,
}: {
  highContrast: boolean
  palettes: CorePalette
  source: number
  theme: ThemeType
}) =>
  new DynamicScheme({
    contrastLevel: highContrast ? 1 : 0,
    isDark: theme === 'dark',
    neutralPalette: palettes.n1,
    neutralVariantPalette: palettes.n2,
    primaryPalette: palettes.a1,
    secondaryPalette: palettes.a2,
    sourceColorHct: Hct.fromInt(source),
    tertiaryPalette: palettes.a3,
    variant: Variant.TONAL_SPOT,
  })

// Generates the colors for an extra color, like warning
const createColorGroup = ({
  highContrast,
  theme,
  value,
}: {
  highContrast: boolean
  theme: ThemeType
  value: number
}): ColorGroup => {
  const scheme = createDynamicScheme({
    highContrast,
    palettes: palettesFor(value),
    source: value,
    theme,
  })
  return {
    color: scheme.primary,
    colorContainer: scheme.primaryContainer,
    onColor: scheme.onPrimary,
    onColorContainer: scheme.onPrimaryContainer,
  }
}

/**
 * Generates the Material schemes. Most projects need `getCustomThemeColors`
 * instead, which returns the color for each token.
 */
export const generateMaterialTheme = ({
  accentColor,
  highContrast = false,
  secondaryColor,
}: {
  accentColor: string
  highContrast?: boolean
  secondaryColor: string
}): MaterialTheme => {
  const source = argbFromHex(accentColor)
  const palettes = palettesFor(source)
  const extraColors = [secondaryColor, warningColor, successColor]

  return {
    customColors: extraColors.map((extraColor) => {
      const value = argbFromHex(extraColor)
      return {
        dark: createColorGroup({ highContrast, theme: 'dark', value }),
        light: createColorGroup({ highContrast, theme: 'light', value }),
      }
    }),
    schemes: {
      dark: createDynamicScheme({
        highContrast,
        palettes,
        source,
        theme: 'dark',
      }),
      light: createDynamicScheme({
        highContrast,
        palettes,
        source,
        theme: 'light',
      }),
    },
  }
}
