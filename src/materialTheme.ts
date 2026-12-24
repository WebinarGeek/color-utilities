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

export interface MaterialTheme {
  accent: Schemes
  secondary: Schemes
  success: Schemes
  warning: Schemes
}

type Schemes = Record<ThemeType, DynamicScheme>

const warningColor = '#FFD51F'
const successColor = '#70804F'

// Brand colors with a lower Lab chroma than this get a less colorful theme
const FULL_THEME_CHROMA = 10

/**
 * Material makes every theme colorful, also for gray: black gives a pink theme.
 * So we reduce the color of the theme when the brand color is almost gray.
 */
const createPalettes = (argb: number): CorePalette => {
  const palettes = CorePalette.of(argb)
  // Lab, because the HCT chroma of gray is not 0
  const [, a, b] = labFromArgb(argb)
  const colorShare = Math.hypot(a, b) / FULL_THEME_CHROMA
  if (colorShare >= 1) return palettes

  const mute = ({ chroma, hue }: TonalPalette) =>
    TonalPalette.fromHueAndChroma(hue, chroma * colorShare)
  return {
    a1: mute(palettes.a1),
    a2: mute(palettes.a2),
    a3: mute(palettes.a3),
    error: palettes.error,
    n1: mute(palettes.n1),
    n2: mute(palettes.n2),
  }
}

/**
 * Uses CorePalette, because the default Tonal Spot palettes are less vibrant
 * than the deprecated `themeFromSourceColor`.
 */
const createSchemes = (color: string, highContrast: boolean): Schemes => {
  const source = argbFromHex(color)
  const palettes = createPalettes(source)
  const createScheme = (isDark: boolean) =>
    new DynamicScheme({
      contrastLevel: highContrast ? 1 : 0,
      isDark,
      neutralPalette: palettes.n1,
      neutralVariantPalette: palettes.n2,
      primaryPalette: palettes.a1,
      secondaryPalette: palettes.a2,
      sourceColorHct: Hct.fromInt(source),
      tertiaryPalette: palettes.a3,
      variant: Variant.TONAL_SPOT,
    })
  return { dark: createScheme(true), light: createScheme(false) }
}

export const generateMaterialTheme = ({
  accentColor,
  highContrast = false,
  secondaryColor,
}: {
  accentColor: string
  highContrast?: boolean
  secondaryColor: string
}): MaterialTheme => ({
  accent: createSchemes(accentColor, highContrast),
  secondary: createSchemes(secondaryColor, highContrast),
  success: createSchemes(successColor, highContrast),
  warning: createSchemes(warningColor, highContrast),
})
