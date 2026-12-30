// Background scenes of the public site. The drawings are in components/ui/scene and
// their colors and motion in styles/scenes.css.
// Labels must differ from the color themes in lib/theme.ts: both are picked on one page.
export const SCENES = [
  {
    id: "bubbles",
    label: "Bubbles",
    description: "Soap bubbles rising behind the headings.",
  },
  {
    id: "christmas",
    label: "Christmas",
    description: "Snow, pine trees and string lights.",
  },
  {
    id: "tet",
    label: "Tết",
    description: "Peach and apricot blossom, red lanterns.",
  },
  {
    id: "nature",
    label: "Trees",
    description: "Leaves on the wind over wooded hills.",
  },
  {
    id: "midautumn",
    label: "Mid-Autumn",
    description: "Full moon, star lanterns and sky lanterns.",
  },
  {
    id: "stars",
    label: "Starry night",
    description: "Twinkling stars and a shooting star.",
  },
  {
    id: "ocean",
    label: "Seaside",
    description: "Rolling waves, a sailboat and a lighthouse.",
  },
  {
    id: "sunrise",
    label: "Sunrise",
    description: "First light over misty mountains.",
  },
  {
    id: "sunset",
    label: "Dusk",
    description: "A low sun over the sea and coconut palms.",
  },
  {
    id: "village",
    label: "Village",
    description: "Tiled roofs, areca palms, rice fields and kites.",
  },
  {
    id: "city",
    label: "City",
    description: "A skyline with windows lighting up.",
  },
  { id: "none", label: "None", description: "Plain background, no motion." },
] as const;

export type SceneId = (typeof SCENES)[number]["id"];

export interface SceneSetting {
  /** What the site shows, or shows between holidays when auto is on. */
  scene: SceneId;
  auto: boolean;
}

export const DEFAULT_SCENE: SceneSetting = { scene: "bubbles", auto: false };

export function parseSceneId(value: unknown): SceneId | null {
  return SCENES.find((scene) => scene.id === value)?.id ?? null;
}

// Stored in one column as "nature", or "auto:nature" when holidays take over.
export const sceneSettingToText = ({ scene, auto }: SceneSetting) =>
  auto ? `auto:${scene}` : scene;

export function parseSceneSetting(
  text: string | null | undefined,
): SceneSetting {
  const auto = !!text?.startsWith("auto:");
  const scene = parseSceneId(auto ? text!.slice(5) : text);
  return scene ? { scene, auto } : DEFAULT_SCENE;
}

const TIME_ZONE = "Asia/Ho_Chi_Minh";
const solar = new Intl.DateTimeFormat("en-u-ca-gregory", {
  timeZone: TIME_ZONE,
  month: "numeric",
  day: "numeric",
});
// The Chinese and Vietnamese calendars are at most a day apart, in rare years.
// The holidays below last a week or more, so that does not matter here.
const lunar = new Intl.DateTimeFormat("en-u-ca-chinese", {
  timeZone: TIME_ZONE,
  month: "numeric",
  day: "numeric",
});

function monthAndDay(format: Intl.DateTimeFormat, date: Date) {
  const parts = format.formatToParts(date);
  const read = (type: string) =>
    parts.find((part) => part.type === type)?.value;
  // A leap month reads "6bis", which Number turns into NaN, so it never matches.
  return { month: Number(read("month")), day: Number(read("day")) };
}

const HOLIDAYS: {
  scene: SceneId;
  label: string;
  matches: (date: Date) => boolean;
}[] = [
  {
    scene: "christmas",
    label: "Christmas",
    matches: (date) => {
      const { month, day } = monthAndDay(solar, date);
      return month === 12 && day >= 15 && day <= 26;
    },
  },
  {
    // From the Kitchen Gods' day to the tenth of the first month.
    scene: "tet",
    label: "Tết",
    matches: (date) => {
      const { month, day } = monthAndDay(lunar, date);
      return (month === 12 && day >= 23) || (month === 1 && day <= 10);
    },
  },
  {
    scene: "midautumn",
    label: "Mid-Autumn",
    matches: (date) => {
      const { month, day } = monthAndDay(lunar, date);
      return month === 8 && day >= 8 && day <= 16;
    },
  },
];

export const holidayOn = (date: Date) =>
  HOLIDAYS.find((holiday) => holiday.matches(date)) ?? null;

export const sceneOn = (setting: SceneSetting, date: Date): SceneId =>
  (setting.auto && holidayOn(date)?.scene) || setting.scene;

/** The first holiday that starts after the given day. */
export function nextHoliday(date: Date) {
  let previous = holidayOn(date);
  for (let i = 1; i < 400; i++) {
    const from = new Date(date.getTime() + i * 86_400_000);
    const holiday = holidayOn(from);
    if (holiday && holiday !== previous) return { ...holiday, from };
    previous = holiday;
  }
  throw new Error("No holiday within a year");
}
