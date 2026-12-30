import type { CSSProperties } from "react";
import { random } from "./random";
import {
  Ground,
  HEIGHT,
  NORMAL,
  hills,
  mountains,
  round,
  spread,
  type DrawingProps,
} from "./shapes";

// Places and times of day: ocean, sunrise, sunset, village and city.

const Wash = () => <div className="scenery-wash" />;

const Birds = () => (
  <svg className="scenery-birds" viewBox="0 0 160 70">
    <path
      d="M6 40q12 -14 22 0q10 -14 22 0M62 16q10 -12 18 0q8 -12 18 0M108 46q9 -10 16 0q7 -10 16 0"
      fill="none"
      stroke="var(--bird)"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** A row of waves that slides sideways by one wave length and starts again. */
function Swell({
  width,
  y,
  height,
  length,
  seconds,
  fill,
}: {
  width: number;
  y: number;
  height: number;
  length: number;
  /** Negative runs the other way. */
  seconds: number;
  fill: string;
}) {
  const count = Math.ceil(width / length) + 2;
  const crest = `M${-length} ${y}${`q${length / 4} ${-height} ${length / 2} 0t${length / 2} 0`.repeat(count)}`;
  return (
    <g
      className="swell"
      style={
        {
          "--shift": `${seconds < 0 ? -length : length}px`,
          "--d": `${Math.abs(seconds)}s`,
        } as CSSProperties
      }
    >
      <path d={`${crest}V${HEIGHT}H${-length}Z`} fill={fill} />
      <path
        d={crest}
        fill="none"
        stroke="var(--foam)"
        strokeWidth="2.5"
        opacity="0.7"
      />
    </g>
  );
}

export const Ocean = ({ top, width }: DrawingProps) => (
  <>
    <Wash />
    {top && <Birds />}
    <Ground width={width}>
      <path
        d={`M${width * 0.52} 206q70 -58 150 -34q60 -50 140 0q70 -10 110 34Z`}
        fill="var(--far)"
      />
      {/* The lighthouse stands on its rock by the right edge. */}
      <g transform={`translate(${width - 130} 214)`}>
        <path
          d="M-84 40C-70 -8 -30 -22 0 -20C40 -22 76 0 96 40Z"
          fill="var(--rock)"
        />
        <path d="M-17 -18L-11 -138H11L17 -18Z" fill="var(--sail)" />
        <path
          d="M-15.6 -46L-14 -78H14L15.6 -46ZM-12.7 -104L-11.4 -130H11.4L12.7 -104Z"
          fill="#d9483f"
        />
        <rect x="-15" y="-146" width="30" height="8" rx="2" fill="#7a4a45" />
        <circle
          className="twinkle"
          cy="-157"
          r="24"
          fill="#f7cf62"
          opacity="0.3"
        />
        <rect x="-9" y="-166" width="18" height="20" fill="#f7cf62" />
        <path d="M-13 -166L0 -182L13 -166Z" fill="#d9483f" />
      </g>
      <Swell
        width={width}
        y={206}
        height={16}
        length={300}
        seconds={16}
        fill="var(--sea-1)"
      />
      <g transform={`translate(${width - 430} 236)`}>
        <g className="sway">
          <path d="M-4 -14V-128" stroke="#8a5b3c" strokeWidth="4" />
          <path d="M2 -126C40 -98 52 -58 54 -24H2Z" fill="var(--sail)" />
          <path d="M-9 -112C-30 -80 -38 -50 -40 -24H-9Z" fill="#e8685c" />
          <path
            d="M-50 -16H62C56 6 44 14 30 14H-24C-38 14 -47 4 -50 -16Z"
            fill="#8a5b3c"
          />
        </g>
      </g>
      <Swell
        width={width}
        y={236}
        height={20}
        length={240}
        seconds={-12}
        fill="var(--sea-2)"
      />
      <Swell
        width={width}
        y={266}
        height={18}
        length={360}
        seconds={14}
        fill="var(--sea-3)"
      />
    </Ground>
  </>
);

const RAYS = Array.from({ length: 16 }, (_, i) => i * 22.5);

export const Sunrise = ({ top, width }: DrawingProps) => (
  <>
    <Wash />
    <svg className="scenery-sun" viewBox="-150 -150 300 300">
      <g className="rays">
        {RAYS.map((angle, i) => (
          <path
            key={angle}
            d={i % 2 ? "M-6 -88L0 -146L6 -88Z" : "M-4 -88L0 -122L4 -88Z"}
            transform={`rotate(${angle})`}
            fill="var(--glow)"
            opacity="0.4"
          />
        ))}
      </g>
      <circle r="96" fill="var(--glow)" opacity="0.3" />
      <circle r="70" fill="var(--sun)" />
    </svg>
    {top && <Birds />}
    <Ground width={width}>
      <path d={mountains(width, 5, 110, 220, 21)} fill="var(--far)" />
      <path d={hills(width, 232, 30, 4, 2)} fill="var(--mist)" opacity="0.55" />
      <path d={mountains(width, 4, 180, 262, 33)} fill="var(--mid)" />
      <path d={hills(width, 268, 26, 5, 4)} fill="var(--mist)" opacity="0.4" />
      <path d={hills(width, 286, 26, 4, 1)} fill="var(--near)" />
    </Ground>
  </>
);

/** A coconut palm leaning over the water, standing on x,y. */
function CoconutPalm({
  x,
  y,
  h,
  lean,
}: {
  x: number;
  y: number;
  h: number;
  lean: 1 | -1;
}) {
  const tipX = round(lean * h * 0.26);
  return (
    <g transform={`translate(${x} ${y})`} fill="none" stroke="var(--near)">
      <path
        d={`M0 0Q${round(lean * h * 0.02)} ${round(-h * 0.6)} ${tipX} ${-h}`}
        strokeWidth={round(h * 0.045)}
        strokeLinecap="round"
      />
      <g transform={`translate(${tipX} ${-h}) scale(${round(h / 20) / 10})`}>
        <g className="sway" fill="var(--near)" stroke="none">
          <path d="M0 0C-26 -34 -70 -34 -98 0C-70 -16 -34 -14 0 0Z" />
          <path d="M0 0C-34 -14 -78 6 -88 46C-66 20 -36 8 0 0Z" />
          <path d="M0 0C-24 8 -48 40 -40 78C-30 46 -18 22 0 0Z" />
          <path d="M0 0C26 -34 70 -34 98 0C70 -16 34 -14 0 0Z" />
          <path d="M0 0C34 -14 78 6 88 46C66 20 36 8 0 0Z" />
          <path d="M0 0C24 8 48 40 40 78C30 46 18 22 0 0Z" />
          <path d="M0 0C-8 -34 -40 -62 -66 -58C-38 -48 -18 -28 0 0Z" />
          <path d="M0 0C8 -34 40 -62 66 -58C38 -48 18 -28 0 0Z" />
        </g>
        <circle cx="-7" cy="8" r="7" fill="var(--near)" />
        <circle cx="8" cy="9" r="7" fill="var(--near)" />
      </g>
    </g>
  );
}

export const Sunset = ({ top, width }: DrawingProps) => (
  <>
    <Wash />
    <svg className="scenery-sun" viewBox="-150 -150 300 300">
      <circle r="146" fill="var(--glow)" opacity="0.16" />
      <circle r="114" fill="var(--glow)" opacity="0.28" />
      <circle r="84" fill="var(--sun)" />
    </svg>
    {top && <Birds />}
    <Ground width={width}>
      <Swell
        width={width}
        y={226}
        height={8}
        length={360}
        seconds={22}
        fill="var(--sea-1)"
      />
      {/* The sun's path on the water. */}
      <g
        className="twinkle"
        stroke="var(--foam)"
        strokeWidth="5"
        strokeLinecap="round"
      >
        {[
          [0, 236, 74],
          [-14, 246, 52],
          [10, 256, 88],
          [-6, 268, 60],
        ].map(([dx, y, w]) => (
          <path
            key={y}
            d={`M${round(width * (width === NORMAL ? 0.805 : 0.85) + dx - w / 2)} ${y}h${w}`}
            opacity="0.75"
          />
        ))}
      </g>
      <Swell
        width={width}
        y={252}
        height={10}
        length={280}
        seconds={-18}
        fill="var(--sea-2)"
      />
      <Swell
        width={width}
        y={276}
        height={10}
        length={420}
        seconds={20}
        fill="var(--sea-3)"
      />
      <path
        d={`M${width - 260} ${HEIGHT}C${width - 190} 262 ${width - 90} 254 ${width} 258V${HEIGHT}Z`}
        fill="var(--near)"
      />
      <CoconutPalm x={width - 92} y={270} h={196} lean={-1} />
      <CoconutPalm x={width - 40} y={270} h={140} lean={1} />
      <path
        d={`M0 ${HEIGHT}V268C60 264 120 276 170 ${HEIGHT}Z`}
        fill="var(--near)"
      />
      <CoconutPalm x={48} y={276} h={110} lean={1} />
    </Ground>
  </>
);

/** A one-storey house under a tiled roof, standing on x,y. */
function House({
  x,
  y,
  s,
  smoke,
}: {
  x: number;
  y: number;
  s: number;
  smoke?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {smoke &&
        [0, 1, 2].map((i) => (
          <circle
            key={i}
            className="smoke"
            style={{ animationDelay: `${-i * 1.7}s` }}
            cx="30"
            cy="-100"
            r="8"
            fill="var(--smoke)"
          />
        ))}
      {smoke && (
        <rect x="24" y="-94" width="12" height="26" fill="var(--roof-line)" />
      )}
      <rect x="-54" y="-46" width="108" height="46" fill="var(--wall)" />
      <path d="M-74 -40Q-52 -50 -42 -84H42Q52 -50 74 -40Z" fill="var(--roof)" />
      <path
        d="M-30 -84Q-34 -56 -46 -42M-10 -84V-42M10 -84V-42M30 -84Q34 -56 46 -42M-60 -52H60M-48 -68H48"
        fill="none"
        stroke="var(--roof-line)"
        strokeWidth="1.8"
      />
      <path
        d="M-46 -84H46"
        stroke="var(--roof-line)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <rect x="-11" y="-32" width="22" height="32" fill="var(--door)" />
      <rect
        className="twinkle"
        x="-42"
        y="-31"
        width="19"
        height="16"
        fill="var(--window)"
      />
      <rect x="23" y="-31" width="19" height="16" fill="var(--window)" />
    </g>
  );
}

/** An areca palm: a bare, straight trunk with a small crown. */
function areca(x: number, y: number, h: number) {
  const top = round(y - h);
  const r = round(h * 0.2);
  const frond = (dx: number, dy: number) =>
    `M${x} ${top}q${round(dx * r * 0.6)} ${round(-r * 0.6)} ${round(dx * r)} ${round(dy * r)}`;
  return `M${x} ${y}V${top}${frond(-1.1, 0.1)}${frond(1.1, 0.1)}${frond(-0.9, 0.7)}${frond(0.9, 0.7)}${frond(-0.6, -0.7)}${frond(0.6, -0.7)}${frond(0.05, -1)}`;
}

const KITES = [
  { x: 86, y: 74, s: 1, fill: "#e5574b", tail: "#f3b63a" },
  { x: 214, y: 118, s: 0.72, fill: "#4a8fe0", tail: "#e5574b" },
  { x: 292, y: 52, s: 0.6, fill: "#f3b63a", tail: "#3fa35f" },
];

export const Village = ({ top, width }: DrawingProps) => (
  <>
    {top && (
      <svg className="scenery-kites" viewBox="0 0 340 200">
        {KITES.map(({ x, y, s, fill, tail }) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
            <path
              d="M0 0Q-30 70 -96 116"
              fill="none"
              stroke="var(--line)"
              strokeWidth="1.2"
            />
            <g className="sway">
              <path d="M0 -44L30 -8L0 40L-30 -8Z" fill={fill} />
              <path d="M0 -44L30 -8H0ZM0 40L-30 -8H0Z" fill={tail} />
              <path
                d="M0 40Q18 56 4 72T10 104"
                fill="none"
                stroke={fill}
                strokeWidth="2"
              />
              {[
                [9, 58],
                [4, 76],
                [10, 100],
              ].map(([bx, by]) => (
                <path
                  key={by}
                  d={`M${bx} ${by}l-9 -5v10zl9 -5v10z`}
                  fill={tail}
                />
              ))}
            </g>
          </g>
        ))}
      </svg>
    )}
    <Ground width={width}>
      <path d={hills(width, 214, 80, 3, 1)} fill="var(--far)" />
      <path
        d={spread(width, 15, 41)
          .map((t) => areca(t.x, 256, 150 * t.scale))
          .join("")}
        fill="none"
        stroke="var(--mid)"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path d={hills(width, 252, 22, 5, 2)} fill="var(--mid)" />
      {spread(width, 5, 57)
        .filter((t) => t.x < width - 420 && t.x > 260)
        .map((t) => (
          <House key={t.x} x={t.x} y={254} s={0.5} />
        ))}
      <path
        d={
          areca(width - 60, 280, 210) +
          areca(width - 296, 278, 160) +
          areca(44, 280, 130)
        }
        fill="none"
        stroke="var(--near)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <House x={width - 340} y={266} s={0.8} />
      <House x={width - 172} y={270} s={1.12} smoke />
      <House x={130} y={266} s={0.8} smoke />
      <path d={hills(width, 276, 12, 5, 3)} fill="var(--field)" />
      {/* Rows of young rice. */}
      <path
        d={Array.from({ length: Math.round(width / 24) }, (_, i) => {
          const x = round((i + random(i, 61)) * 24);
          return `M${x} ${288 + (i % 3) * 5}l-4 -11m4 11v-13m0 13l4 -11`;
        }).join("")}
        stroke="var(--near)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </Ground>
  </>
);

/** Towers side by side, tallest on the right, with some of their windows. */
function skyline(
  width: number,
  density: number,
  tallest: number,
  salt: number,
) {
  const step = NORMAL / density;
  const count = Math.ceil(width / step);
  let towers = "";
  const windows = ["", "", ""];
  for (let i = 0; i < count; i++) {
    const side = Math.abs((i / count) * 2 - 1) * (i / count < 0.5 ? 0.5 : 1);
    const h = tallest * (0.26 + 0.5 * side + 0.24 * random(i, salt));
    const w = step * (0.7 + 0.24 * random(i, salt + 1));
    const x = i * step + (step - w) / 2;
    const y = HEIGHT - h;
    towers += `M${round(x)} ${HEIGHT}V${round(y)}`;
    const roof = Math.floor(random(i, salt + 2) * 4);
    if (roof === 0) towers += `h${round(w)}`;
    if (roof === 1) towers += `l${round(w)} ${round(-w * 0.28)}`;
    if (roof === 2)
      towers += `h${round(w * 0.2)}v-12h${round(w * 0.6)}v12h${round(w * 0.2)}`;
    if (roof === 3)
      towers += `l${round(w * 0.46)} -14v-22h${round(w * 0.08)}v22l${round(w * 0.46)} 14`;
    towers += `V${HEIGHT}Z`;
    const columns = Math.floor((w - 10) / 13);
    for (let row = 0; row < (h - 16) / 17; row++)
      for (let column = 0; column < columns; column++) {
        const chance = random(i * 97 + row * 13 + column, salt + 3);
        if (chance > 0.42) continue;
        windows[Math.floor(chance * 1000) % 3] +=
          `M${round(x + 8 + column * 13)} ${round(y + 12 + row * 17)}h6v8h-6z`;
      }
  }
  return { towers, windows };
}

export const City = ({ width }: DrawingProps) => {
  const far = skyline(width, 26, 190, 71);
  const near = skyline(width, 15, 196, 83);
  return (
    <>
      <Wash />
      <Ground width={width}>
        <path d={far.towers} fill="var(--far)" />
        {/* One tall tapering tower gives the skyline its own shape. */}
        <g transform={`translate(${width - 250} ${HEIGHT})`}>
          <path
            d="M-34 0V-120H-26V-176H-18V-218H-9V-244H-3V-284H3V-244H9V-218H18V-176H26V-120H34V0Z"
            fill="var(--mid)"
          />
          <circle className="twinkle" cy="-284" r="5" fill="#e5484d" />
          <path
            d="M-16 -206V-40M0 -232V-40M16 -206V-40"
            stroke="var(--window)"
            strokeWidth="3"
            strokeDasharray="7 9"
          />
        </g>
        <path d={near.towers} fill="var(--near)" />
        {near.windows.map((d, i) => (
          <path
            key={i}
            className={i ? "twinkle" : undefined}
            style={i ? { animationDuration: `${5 + i * 3}s` } : undefined}
            d={d}
            fill="var(--window)"
          />
        ))}
      </Ground>
    </>
  );
};
