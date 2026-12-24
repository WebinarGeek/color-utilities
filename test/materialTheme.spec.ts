import { Contrast, Hct, hexFromArgb } from '@material/material-color-utilities'
import { generateMaterialTheme } from '../src/materialTheme.ts'

const getContrast = (foreground: number, background: number) =>
  Contrast.ratioOfTones(
    Hct.fromInt(foreground).tone,
    Hct.fromInt(background).tone,
  )

// A gray color has the same value for red, green and blue
const expectGray = (argb: number) => {
  const hex = hexFromArgb(argb)
  expect(hex.slice(1, 3)).toBe(hex.slice(3, 5))
  expect(hex.slice(1, 3)).toBe(hex.slice(5, 7))
}

describe('generateMaterialTheme', () => {
  test('Keeps the generated theme colors stable', () => {
    const { accent, secondary, success, warning } = generateMaterialTheme({
      accentColor: '#1E69FF',
      secondaryColor: '#FF9D1F',
    })

    // Pin the brand and surface colors in both modes using ARGB values.
    expect(accent.light).toMatchObject({
      onPrimary: 0xffffffff,
      primary: 0xff0053d9,
      primaryContainer: 0xffdbe1ff,
      secondary: 0xff585e72,
      surface: 0xfffbf8fd,
      surfaceContainer: 0xffefedf1,
      surfaceContainerHigh: 0xffe9e7ec,
      surfaceContainerHighest: 0xffe4e2e6,
      surfaceContainerLow: 0xfff5f3f7,
      surfaceContainerLowest: 0xffffffff,
    })
    expect(accent.dark).toMatchObject({
      onPrimary: 0xff002a77,
      primary: 0xffb4c5ff,
      primaryContainer: 0xff003ea7,
      secondary: 0xffc1c6dd,
      surface: 0xff131316,
      surfaceContainer: 0xff1f1f23,
      surfaceContainerHigh: 0xff292a2d,
      surfaceContainerHighest: 0xff343438,
      surfaceContainerLow: 0xff1b1b1f,
      surfaceContainerLowest: 0xff0d0e11,
    })

    expect(secondary).toMatchObject({
      dark: {
        onPrimary: 0xff4a2900,
        onPrimaryContainer: 0xffffdcbd,
        primary: 0xffffb86f,
        primaryContainer: 0xff693c00,
      },
      light: {
        onPrimary: 0xffffffff,
        onPrimaryContainer: 0xff693c00,
        primary: 0xff8a5100,
        primaryContainer: 0xffffdcbd,
      },
    })
    expect(warning).toMatchObject({
      dark: {
        onPrimary: 0xff3b2f00,
        onPrimaryContainer: 0xffffe178,
        primary: 0xffebc300,
        primaryContainer: 0xff554500,
      },
      light: {
        onPrimary: 0xffffffff,
        onPrimaryContainer: 0xff554500,
        primary: 0xff715d00,
        primaryContainer: 0xffffe178,
      },
    })
    expect(success).toMatchObject({
      dark: {
        onPrimary: 0xff253600,
        onPrimaryContainer: 0xffccef85,
        primary: 0xffb1d26c,
        primaryContainer: 0xff374e00,
      },
      light: {
        onPrimary: 0xffffffff,
        onPrimaryContainer: 0xff374e00,
        primary: 0xff4b6709,
        primaryContainer: 0xffccef85,
      },
    })
  })

  test('Gives almost gray colors a weaker color boost', () => {
    // Almost gray, so the theme gets 35% of its color. Without this it would
    // be the stronger blue 0xff3d5aa9.
    const { accent, secondary } = generateMaterialTheme({
      accentColor: '#78787E',
      secondaryColor: '#78787E',
    })

    expect(accent.light).toMatchObject({
      primary: 0xff585e73,
      primaryContainer: 0xffdce1fb,
    })
    expect(accent.dark).toMatchObject({
      primary: 0xffc0c6de,
      primaryContainer: 0xff40465a,
    })
    expect(secondary.light.primary).toBe(0xff585e73)
  })

  test.each(['#000000', '#FFFFFF', '#808080'])(
    'Generates gray colors for %s',
    (grayColor) => {
      const { accent, secondary } = generateMaterialTheme({
        accentColor: grayColor,
        secondaryColor: grayColor,
      })

      for (const theme of ['light', 'dark'] as const) {
        expectGray(accent[theme].primary)
        expectGray(accent[theme].primaryContainer)
        expectGray(accent[theme].secondaryContainer)
        expectGray(accent[theme].surface)
        expectGray(secondary[theme].primary)
      }
    },
  )

  test.each(['light', 'dark'] as const)(
    'Generates at least 7:1 contrast for text in high contrast %s mode',
    (theme) => {
      const { accent, secondary } = generateMaterialTheme({
        accentColor: '#1E69FF',
        highContrast: true,
        secondaryColor: '#FF9D1F',
      })
      const normalScheme = generateMaterialTheme({
        accentColor: '#1E69FF',
        secondaryColor: '#FF9D1F',
      }).accent[theme]
      const scheme = accent[theme]
      const tertiary = secondary[theme]

      expect(getContrast(scheme.onSurface, scheme.surface)).toBeGreaterThan(7)
      expect(getContrast(scheme.primary, scheme.surface)).toBeGreaterThan(7)
      expect(
        getContrast(scheme.onPrimaryContainer, scheme.primaryContainer),
      ).toBeGreaterThan(7)
      expect(
        getContrast(tertiary.onPrimaryContainer, tertiary.primaryContainer),
      ).toBeGreaterThan(7)

      // Validate the high contrast scheme has higher contrast than the normal scheme
      expect(getContrast(scheme.primary, scheme.surface)).toBeGreaterThan(
        getContrast(normalScheme.primary, normalScheme.surface),
      )
    },
  )

  test('Keeps the same surface in high contrast', () => {
    const normalTheme = generateMaterialTheme({
      accentColor: '#E30613',
      secondaryColor: '#FF9D1F',
    })
    const highContrastTheme = generateMaterialTheme({
      accentColor: '#E30613',
      highContrast: true,
      secondaryColor: '#FF9D1F',
    })

    expect(highContrastTheme.accent.light.surface).toBe(
      normalTheme.accent.light.surface,
    )
    expect(highContrastTheme.accent.dark.surface).toBe(
      normalTheme.accent.dark.surface,
    )
  })
})
