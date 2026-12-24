import {
  getCustomThemeColors,
  getDefaultThemeColors,
  getThemeColors,
} from '../src/index.ts'

const brandColors = { accentColor: '#E30613', secondaryColor: '#00AA55' }

describe('themeColors', () => {
  test('Returns the default colors for each theme', () => {
    expect(getDefaultThemeColors({ theme: 'light' })).toMatchObject({
      primary: '#0053d9',
      surface: '#faf8ff',
    })
    expect(getDefaultThemeColors({ theme: 'dark' })).toMatchObject({
      primary: '#b4c5ff',
      surface: '#08122d',
    })
    expect(
      getDefaultThemeColors({ highContrast: true, theme: 'dark' }),
    ).toMatchObject({ primary: '#dbe1ff', surface: '#121318' })
  })

  test('Does not change the default colors when a caller edits the result', () => {
    getDefaultThemeColors({ theme: 'light' }).primary = '#000000'

    expect(getDefaultThemeColors({ theme: 'light' }).primary).toBe('#0053d9')
  })

  test.each(['light', 'dark'] as const)(
    'Custom and default %s themes have the same tokens',
    (theme) => {
      const customColors = getCustomThemeColors({ ...brandColors, theme })

      expect(Object.keys(customColors).sort()).toEqual(
        Object.keys(getDefaultThemeColors({ theme })).sort(),
      )
    },
  )

  test('Uses the exact brand colors', () => {
    const colors = getCustomThemeColors({
      ...brandColors,
      applyExactThemeColors: true,
      theme: 'light',
    })

    expect(colors.primary).toBe('#e30613')
    expect(colors.tertiary).toBe('#00aa55')
  })

  test('Ignores exact brand colors in high contrast', () => {
    const options = {
      ...brandColors,
      highContrast: true,
      theme: 'light',
    } as const

    expect(
      getCustomThemeColors({ ...options, applyExactThemeColors: true }),
    ).toEqual(getCustomThemeColors(options))
  })

  test('Picks the default or the custom theme from the settings', () => {
    const settings = { ...brandColors, theme: 'dark' } as const

    expect(getThemeColors(settings)).toEqual(
      getDefaultThemeColors({ theme: 'dark' }),
    )
    expect(getThemeColors({ ...settings, customThemeEnabled: true })).toEqual(
      getCustomThemeColors(settings),
    )
  })
})
