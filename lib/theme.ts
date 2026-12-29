// The colors for each theme live in styles/globals.css under [data-theme="<id>"].
export const THEMES = [
  { id: "monochrome", label: "Monochrome", description: "White, gray and black." },
  { id: "warm", label: "Warm paper", description: "Cream background, warm grays." },
  { id: "cool", label: "Cool slate", description: "Blue-tinted grays." },
  { id: "ocean", label: "Ocean", description: "Navy ink on pale blue." },
  { id: "forest", label: "Forest", description: "Deep green with soft sage." },
  { id: "rose", label: "Rose", description: "Wine red with blush pink." },
  { id: "sunset", label: "Sunset", description: "Burnt orange with warm sand." },
  { id: "lavender", label: "Lavender", description: "Deep violet with lilac." },
  { id: "teal", label: "Teal", description: "Deep teal with pale aqua." },
  { id: "dark", label: "Dark", description: "Dark background on every page." },
  { id: "midnight", label: "Midnight", description: "Dark navy on every page." },
  { id: "aubergine", label: "Aubergine", description: "Dark plum on every page." },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];

export const DEFAULT_THEME: ThemeId = "monochrome";

export function parseThemeId(value: unknown): ThemeId | null {
  return THEMES.find((theme) => theme.id === value)?.id ?? null;
}
