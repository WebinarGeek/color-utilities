import { getOppositeTheme, isTheme, isValidHexColor } from '../src/index.ts'

describe('helpers', () => {
  test('Returns the opposite theme', () => {
    expect(getOppositeTheme('light')).toBe('dark')
    expect(getOppositeTheme('dark')).toBe('light')
  })

  test('Accepts only light and dark as theme', () => {
    expect(isTheme('light')).toBe(true)
    expect(isTheme('dark')).toBe(true)
    expect(isTheme('auto')).toBe(false)
    expect(isTheme(null)).toBe(false)
  })

  test('Accepts a hex color with a hash and 6 characters', () => {
    expect(isValidHexColor('#1E69FF')).toBe(true)
    expect(isValidHexColor('1E69FF')).toBe(false)
    expect(isValidHexColor('#FFF')).toBe(false)
    expect(isValidHexColor(null)).toBe(false)
    expect(isValidHexColor(undefined)).toBe(false)
  })
})
