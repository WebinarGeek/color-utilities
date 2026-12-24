import { getThemeColors } from '../src/index.ts'

const brandColors = { accentColor: '#E30613', secondaryColor: '#00AA55' }
const customTheme = { ...brandColors, customThemeEnabled: true }

describe('themeColors', () => {
  test('Returns the default colors for each theme', () => {
    expect(getThemeColors({ theme: 'light' })).toMatchObject({
      primary: '#0053d9',
      surface: '#faf8ff',
    })
    expect(getThemeColors({ theme: 'dark' })).toMatchObject({
      primary: '#b4c5ff',
      surface: '#08122d',
    })
    expect(getThemeColors({ highContrast: true, theme: 'dark' })).toMatchObject(
      { primary: '#dbe1ff', surface: '#121318' },
    )
  })

  test('Does not change the default colors when a caller edits the result', () => {
    getThemeColors({ theme: 'light' }).primary = '#000000'

    expect(getThemeColors({ theme: 'light' }).primary).toBe('#0053d9')
  })

  test.each(['light', 'dark'] as const)(
    'Custom and default %s themes have the same tokens',
    (theme) => {
      const customColors = getThemeColors({ ...customTheme, theme })

      expect(Object.keys(customColors).sort()).toEqual(
        Object.keys(getThemeColors({ theme })).sort(),
      )
    },
  )

  test('Uses the exact brand colors', () => {
    const colors = getThemeColors({
      ...customTheme,
      applyExactThemeColors: true,
      theme: 'light',
    })

    expect(colors.primary).toBe('#e30613')
    expect(colors.tertiary).toBe('#00aa55')
  })

  test('Ignores exact brand colors in high contrast', () => {
    const options = {
      ...customTheme,
      highContrast: true,
      theme: 'light',
    } as const

    expect(getThemeColors({ ...options, applyExactThemeColors: true })).toEqual(
      getThemeColors(options),
    )
  })

  test('Ignores the brand colors when the custom theme is off', () => {
    expect(getThemeColors({ ...brandColors, theme: 'dark' })).toEqual(
      getThemeColors({ theme: 'dark' }),
    )
  })

  test('Uses the WebinarGeek colors when a custom theme has no colors', () => {
    expect(
      getThemeColors({
        accentColor: null,
        customThemeEnabled: true,
        secondaryColor: null,
        theme: 'dark',
      }),
    ).toEqual(
      getThemeColors({
        accentColor: '#1E69FF',
        customThemeEnabled: true,
        secondaryColor: '#FF9D1F',
        theme: 'dark',
      }),
    )
  })
})
