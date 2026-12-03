Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
// src/helpers.ts
const getOppositeTheme = (theme) => theme === "light" ? "dark" : "light";
const isValidHexColor = (value) => typeof value === "string" && value.length === 7 && value.startsWith("#");
// src/types.ts
const defaultAccentColor = "#1E69FF";
const defaultSecondaryColor = "#FF9D1F";
const defaultCustomColor = {
	accent: defaultAccentColor,
	secondary: defaultSecondaryColor
};
const themes = ["light", "dark"];
const defaultTheme = "dark";
const isTheme = (value) => typeof value === "string" && ["dark", "light"].includes(value);
exports.defaultAccentColor = defaultAccentColor;
exports.defaultCustomColor = defaultCustomColor;
exports.defaultSecondaryColor = defaultSecondaryColor;
exports.defaultTheme = defaultTheme;
exports.getOppositeTheme = getOppositeTheme;
exports.isTheme = isTheme;
exports.isValidHexColor = isValidHexColor;
exports.themes = themes;
