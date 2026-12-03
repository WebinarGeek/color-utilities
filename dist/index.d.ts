export declare const defaultAccentColor = "#1E69FF";
export declare const defaultSecondaryColor = "#FF9D1F";
export declare const defaultCustomColor: {
  accent: string;
  secondary: string;
};
type CustomThemeColor = keyof typeof defaultCustomColor;
export declare const themes: readonly ["light", "dark"];
type ThemeType = (typeof themes)[number];
export declare const defaultTheme = "dark";
export declare const isTheme: (value: unknown) => value is ThemeType;
interface ThemeConfiguration {
  accentColor?: null | string;
  applyExactThemeColors?: boolean;
  customThemeEnabled?: boolean;
  highContrast?: boolean;
  secondaryColor?: null | string;
  theme: ThemeType;
}
export declare const getOppositeTheme: (theme: ThemeType) => ThemeType;
export declare const isValidHexColor: (value: null | string | undefined) => value is string;
export type { CustomThemeColor, ThemeConfiguration, ThemeType };