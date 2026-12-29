// The colors for each theme live in styles/globals.css under [data-theme="<id>"].
export const THEMES = [
  { id: "monochrome", label: "Monochrome", description: "White, gray and black." },
  { id: "warm", label: "Warm paper", description: "Cream background, warm grays." },
  { id: "cool", label: "Cool slate", description: "Blue-tinted grays." },
  { id: "dark", label: "Dark", description: "Dark background on every page." },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];

export const DEFAULT_THEME: ThemeId = "monochrome";

export function parseThemeId(value: unknown): ThemeId | null {
  return THEMES.find((theme) => theme.id === value)?.id ?? null;
}
