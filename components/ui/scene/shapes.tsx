import { random } from "./random";

// Shapes and measures the scene drawings share.
export const HEIGHT = 300;
// The drawing is scaled to fill its box. Sections that end in a Wave get a flatter box,
// so they need a wider drawing: a narrow one would be cut off at the treetops.
export const NORMAL = 1440;
export const WIDE = 2400;

export type DrawingProps = { top: boolean; width: number };

export const round = (n: number) => Math.round(n * 10) / 10;

/** Ground that rolls up and down, closed at the bottom of the drawing. */
export function hills(
  width: number,
  base: number,
  height: number,
  bumps: number,
  shift = 0,
) {
  const count = Math.round((bumps * width) / NORMAL);
  const step = width / count;
  let d = `M0 ${HEIGHT}V${base}`;
  for (let i = 0; i < count; i++) {
    const x = i * step;
    const lift = height * (0.55 + 0.45 * Math.sin(i * 2.4 + shift));
    d += `C${round(x + step * 0.3)} ${round(base - lift)} ${round(x + step * 0.7)} ${round(base - lift)} ${round(x + step)} ${base}`;
  }
  return `${d}V${HEIGHT}Z`;
}

/** Trees are tall at the sides, tallest on the right: text sits in the middle or on the left. */
export function spread(width: number, density: number, salt: number) {
  const count = Math.round((density * width) / NORMAL);
  return Array.from({ length: count }, (_, i) => {
    const x = ((i + 0.2 + random(i, salt) * 0.6) / count) * width;
    const side = (x - width / 2) / (width / 2);
    const height = side < 0 ? 0.42 - 0.3 * side : 0.42 + 0.58 * side;
    return { x: round(x), scale: height * (0.8 + 0.4 * random(i, salt + 1)) };
  });
}

export function Ground({
  width,
  children,
}: {
  width: number;
  children: React.ReactNode;
}) {
  return (
    <svg
      className="scenery-ground"
      viewBox={`0 0 ${width} ${HEIGHT}`}
      preserveAspectRatio="xMidYMax slice"
    >
      {children}
    </svg>
  );
}

/** A sharp ridge with peaks between the two heights, highest on the right. */
export function mountains(
  width: number,
  peaks: number,
  high: number,
  low: number,
  salt: number,
) {
  const count = Math.round((peaks * width) / NORMAL);
  const step = width / count;
  let d = `M0 ${HEIGHT}V${low}`;
  for (let i = 0; i < count; i++) {
    const reach = 0.45 + 0.35 * (i / count) + 0.2 * random(i, salt);
    d += `L${round((i + 0.35 + 0.3 * random(i, salt + 1)) * step)} ${round(low - (low - high) * reach)}L${round((i + 1) * step)} ${round(low - 12 * random(i, salt + 2))}`;
  }
  return `${d}V${HEIGHT}Z`;
}
