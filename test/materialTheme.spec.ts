import { Contrast, Hct, hexFromArgb } from '@material/material-color-utilities'
import { generateMaterialTheme } from '../src/index.ts'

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
    const { customColors, schemes } = generateMaterialTheme({
      accentColor: '#1E69FF',
      secondaryColor: '#FF9D1F',
    })

    // Pin the brand and surface colors in both modes using ARGB values.
    expect(schemes.light).toMatchObject({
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
    expect(schemes.dark).toMatchObject({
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

    expect(customColors).toEqual([
      // Secondary
      {
        dark: {
          color: 0xffffb86f,
          colorContainer: 0xff693c00,
          onColor: 0xff4a2900,
          onColorContainer: 0xffffdcbd,
        },
        light: {
          color: 0xff8a5100,
          colorContainer: 0xffffdcbd,
          onColor: 0xffffffff,
          onColorContainer: 0xff693c00,
        },
      },
      // Warning
      {
        dark: {
          color: 0xffebc300,
          colorContainer: 0xff554500,
          onColor: 0xff3b2f00,
          onColorContainer: 0xffffe178,
        },
        light: {
          color: 0xff715d00,
          colorContainer: 0xffffe178,
          onColor: 0xffffffff,
          onColorContainer: 0xff554500,
        },
      },
      // Success
      {
        dark: {
          color: 0xffb1d26c,
          colorContainer: 0xff374e00,
          onColor: 0xff253600,
          onColorContainer: 0xffccef85,
        },
        light: {
          color: 0xff4b6709,
          colorContainer: 0xffccef85,
          onColor: 0xffffffff,
          onColorContainer: 0xff374e00,
        },
      },
    ])
  })

  test('Gives almost gray colors a weaker color boost', () => {
    // Almost gray, so the theme gets 35% of its color. Without this it would
    // be the stronger blue 0xff3d5aa9.
    const { customColors, schemes } = generateMaterialTheme({
      accentColor: '#78787E',
      secondaryColor: '#78787E',
    })

    expect(schemes.light).toMatchObject({
      primary: 0xff585e73,
      primaryContainer: 0xffdce1fb,
    })
    expect(schemes.dark).toMatchObject({
      primary: 0xffc0c6de,
      primaryContainer: 0xff40465a,
    })
    expect(customColors[0].light.color).toBe(0xff585e73)
  })

  test.each(['#000000', '#FFFFFF', '#808080'])(
    'Generates gray colors for %s',
    (grayColor) => {
      const { customColors, schemes } = generateMaterialTheme({
        accentColor: grayColor,
        secondaryColor: grayColor,
      })

      for (const theme of ['light', 'dark'] as const) {
        expectGray(schemes[theme].primary)
        expectGray(schemes[theme].primaryContainer)
        expectGray(schemes[theme].secondaryContainer)
        expectGray(schemes[theme].surface)
        expectGray(customColors[0][theme].color)
      }
    },
  )

  test.each(['light', 'dark'] as const)(
    'Generates at least 7:1 contrast for text in high contrast %s mode',
    (theme) => {
      const { customColors, schemes } = generateMaterialTheme({
        accentColor: '#1E69FF',
        highContrast: true,
        secondaryColor: '#FF9D1F',
      })
      const normalScheme = generateMaterialTheme({
        accentColor: '#1E69FF',
        secondaryColor: '#FF9D1F',
      }).schemes[theme]
      const scheme = schemes[theme]
      const tertiary = customColors[0][theme]

      expect(getContrast(scheme.onSurface, scheme.surface)).toBeGreaterThan(7)
      expect(getContrast(scheme.primary, scheme.surface)).toBeGreaterThan(7)
      expect(
        getContrast(scheme.onPrimaryContainer, scheme.primaryContainer),
      ).toBeGreaterThan(7)
      expect(
        getContrast(tertiary.onColorContainer, tertiary.colorContainer),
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

    expect(highContrastTheme.schemes.light.surface).toBe(
      normalTheme.schemes.light.surface,
    )
    expect(highContrastTheme.schemes.dark.surface).toBe(
      normalTheme.schemes.dark.surface,
    )
  })
})
