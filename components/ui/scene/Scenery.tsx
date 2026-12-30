import type { SceneId } from "@/lib/scene";
import { cn } from "@/lib/utils";
import { random } from "./random";
import { starPath } from "./Symbols";

const HEIGHT = 300;
// The drawing is scaled to fill its box. Sections that end in a Wave get a flatter box,
// so they need a wider drawing: a narrow one would be cut off at the treetops.
const NORMAL = 1440;
const WIDE = 2400;

type DrawingProps = { top: boolean; width: number };

const round = (n: number) => Math.round(n * 10) / 10;

/** Ground that rolls up and down, closed at the bottom of the drawing. */
function hills(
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

/** A pine of three tiers, standing on x,y. */
function pine(x: number, y: number, h: number) {
  const w = h * 0.3;
  const side = (s: 1 | -1) => {
    const p = (px: number, py: number) =>
      `${round(x + s * w * px)} ${round(y - h * py)}`;
    return `M${p(0, 1)}Q${p(0.15, 0.8)} ${p(0.55, 0.64)}L${p(0.2, 0.66)}Q${p(0.4, 0.46)} ${p(0.8, 0.34)}L${p(0.3, 0.37)}Q${p(0.55, 0.16)} ${p(1, 0.06)}L${p(0.12, 0.1)}L${p(0.12, 0)}L${p(0, 0)}Z`;
  };
  return side(1) + side(-1);
}

/** Trees are tall at the sides, tallest on the right: text sits in the middle or on the left. */
function spread(width: number, density: number, salt: number) {
  const count = Math.round((density * width) / NORMAL);
  return Array.from({ length: count }, (_, i) => {
    const x = ((i + 0.2 + random(i, salt) * 0.6) / count) * width;
    const side = (x - width / 2) / (width / 2);
    const height = side < 0 ? 0.42 - 0.3 * side : 0.42 + 0.58 * side;
    return { x: round(x), scale: height * (0.8 + 0.4 * random(i, salt + 1)) };
  });
}

function Ground({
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

const BULBS = ["#e5484d", "#f3b63a", "#3fa35f", "#4a8fe0"];

function Christmas({ top, width }: DrawingProps) {
  const lights = Array.from({ length: 18 }, (_, i) => {
    const t = (i + 0.5) / 18;
    // Six swags across the width.
    const swag = Math.sin(((t * 6) % 1) * Math.PI);
    return { x: round(t * NORMAL), y: round(10 + swag * 30) };
  });
  return (
    <>
      {top && (
        <svg
          className="scenery-top"
          viewBox={`0 0 ${NORMAL} 80`}
          preserveAspectRatio="xMidYMin slice"
        >
          <path
            d={`M0 8${Array.from({ length: 6 }, (_, i) => `Q${i * 240 + 120} 72 ${(i + 1) * 240} 8`).join("")}`}
            fill="none"
            stroke="var(--line)"
            strokeWidth="2"
          />
          {lights.map(({ x, y }, i) => (
            <g
              key={i}
              className="twinkle"
              style={{ animationDelay: `-${(i % 5) * 0.7}s` }}
            >
              <circle
                cx={x}
                cy={y + 9}
                r="13"
                fill={BULBS[i % 4]}
                opacity="0.18"
              />
              <rect
                x={x - 3}
                y={y - 2}
                width="6"
                height="5"
                fill="var(--line)"
              />
              <ellipse cx={x} cy={y + 9} rx="5" ry="7" fill={BULBS[i % 4]} />
            </g>
          ))}
        </svg>
      )}
      <Ground width={width}>
        <path
          fill="var(--far)"
          d={spread(width, 26, 1)
            .map((t) => pine(t.x, 262, 130 * t.scale))
            .join("")}
        />
        <path fill="var(--far)" d={hills(width, 262, 14, 5)} />
        <path
          fill="var(--mid)"
          d={spread(width, 17, 4)
            .map((t) => pine(t.x, 278, 185 * t.scale))
            .join("")}
        />
        <path
          fill="var(--near)"
          d={[60, 168, width - 175, width - 48]
            .map((x, i) => pine(x, 296, [175, 125, 265, 185][i]))
            .join("")}
        />
        {/* The tree by the right edge is dressed for the evening. */}
        <g transform={`translate(${width - 175} 0)`}>
          <path d={starPath(15)} transform="translate(0 30)" fill="#f3b63a" />
          {[
            [-13, 92],
            [17, 110],
            [-25, 158],
            [5, 150],
            [35, 178],
            [-43, 232],
            [-7, 214],
            [25, 236],
            [57, 250],
          ].map(([x, y], i) => (
            <circle
              key={x}
              className="twinkle"
              style={{ animationDelay: `-${i * 0.5}s` }}
              cx={x}
              cy={y}
              r="5"
              fill={BULBS[i % 4]}
            />
          ))}
        </g>
        <path fill="var(--snow)" d={hills(width, 286, 16, 4, 1)} />
      </Ground>
    </>
  );
}

// Blossoms along the branch: x, y, size.
const BLOSSOMS = [
  [392, 34, 44],
  [350, 62, 34],
  [316, 40, 30],
  [300, 92, 46],
  [262, 72, 30],
  [246, 122, 38],
  [214, 96, 44],
  [180, 138, 34],
  [158, 104, 28],
  [128, 142, 42],
  [92, 126, 30],
  [66, 158, 36],
  [286, 150, 32],
  [270, 190, 42],
  [330, 118, 28],
  [232, 206, 28],
  [36, 146, 24],
];

function Branch({ flower, className }: { flower: string; className: string }) {
  return (
    <svg className={cn("scenery-branch", className)} viewBox="0 0 420 240">
      <g fill="none" stroke="var(--bark)" strokeLinecap="round">
        <path
          d="M424 14C372 26 340 74 292 90S196 104 148 122S74 146 30 146"
          strokeWidth="8"
        />
        <path d="M300 88C288 122 290 150 262 196" strokeWidth="5" />
        <path d="M352 56C332 44 320 40 306 34" strokeWidth="4" />
        <path d="M214 106C196 118 186 130 176 142" strokeWidth="4" />
        <path d="M150 121C156 108 158 104 160 96" strokeWidth="3" />
        <path d="M262 98C262 86 262 78 258 66" strokeWidth="3" />
      </g>
      {[
        [334, 90],
        [198, 122],
        [110, 148],
        [280, 122],
        [240, 186],
        [52, 134],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="5" fill="var(--bud)" />
      ))}
      {BLOSSOMS.map(([x, y, size]) => (
        <use
          key={x}
          href={`#scene-${flower}`}
          x={x - size / 2}
          y={y - size / 2}
          width={size}
          height={size}
        />
      ))}
    </svg>
  );
}

const Hanging = ({ href, className }: { href: string; className: string }) => (
  <svg className={cn("scenery-hanging", className)}>
    <use href={href} />
  </svg>
);

const Tet = ({ top }: DrawingProps) => (
  <>
    {top && (
      <>
        <Branch flower="peach" className="scenery-branch-top" />
        <Hanging href="#scene-lantern" className="hang-a" />
        <Hanging href="#scene-lantern" className="hang-b" />
      </>
    )}
    <Branch flower="apricot" className="scenery-branch-bottom" />
  </>
);

/** A leafy tree standing on x,y: a trunk and four round clumps. */
function Tree({
  x,
  y,
  size,
  fill,
}: {
  x: number;
  y: number;
  size: number;
  fill: string;
}) {
  const at = (n: number) => round(size * n);
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d={`M${at(-0.05)} 0L${at(-0.03)} ${at(-0.5)}H${at(0.03)}L${at(0.05)} 0Z`}
        fill="var(--bark)"
      />
      <g fill={fill}>
        <circle cx={at(-0.2)} cy={at(-0.5)} r={at(0.2)} />
        <circle cx={at(0.2)} cy={at(-0.48)} r={at(0.19)} />
        <circle cx={at(-0.05)} cy={at(-0.72)} r={at(0.25)} />
        <circle cx={at(0.1)} cy={at(-0.56)} r={at(0.22)} />
      </g>
    </g>
  );
}

const Nature = ({ width }: DrawingProps) => (
  <Ground width={width}>
    <path fill="var(--far)" d={hills(width, 210, 90, 3)} />
    {spread(width, 16, 7).map((t) => (
      <Tree key={t.x} x={t.x} y={250} size={120 * t.scale} fill="var(--mid)" />
    ))}
    <path fill="var(--mid)" d={hills(width, 250, 34, 4, 2)} />
    {[
      [70, 150],
      [190, 105],
      [width - 200, 150],
      [width - 78, 230],
    ].map(([x, size]) => (
      <Tree key={x} x={x} y={286} size={size} fill="var(--near)" />
    ))}
    <path fill="var(--near)" d={hills(width, 284, 20, 6, 1)} />
    <path
      fill="none"
      stroke="var(--near)"
      strokeWidth="3"
      strokeLinecap="round"
      d={Array.from({ length: Math.round(width / 31) }, (_, i) => {
        const x = round((i + random(i, 3)) * 31);
        const h = round(12 + random(i, 5) * 20);
        return `M${x} 284q${i % 2 ? 6 : -6} ${-h / 2} ${i % 2 ? 9 : -9} ${-h}`;
      }).join("")}
    />
  </Ground>
);

const CLOUD =
  "M10 60C-6 60 -4 38 14 38C12 18 40 10 52 26C60 4 98 6 100 30C118 20 140 34 132 48C150 46 150 60 138 60Z";

const MidAutumn = ({ top, width }: DrawingProps) => (
  <>
    {top && (
      <>
        <svg className="scenery-moon" viewBox="0 0 240 240">
          <circle cx="120" cy="120" r="118" fill="var(--glow)" opacity="0.18" />
          <circle cx="120" cy="120" r="94" fill="var(--glow)" opacity="0.3" />
          <circle cx="120" cy="120" r="72" fill="var(--moon)" />
          <g fill="var(--glow)" opacity="0.45">
            <circle cx="96" cy="98" r="13" />
            <circle cx="142" cy="136" r="17" />
            <circle cx="104" cy="152" r="8" />
            <circle cx="146" cy="88" r="7" />
          </g>
        </svg>
        <svg className="scenery-cloud cloud-a" viewBox="0 0 150 64">
          <path d={CLOUD} fill="var(--cloud)" />
        </svg>
        <svg className="scenery-cloud cloud-b" viewBox="0 0 150 64">
          <path d={CLOUD} fill="var(--cloud)" />
        </svg>
        <Hanging href="#scene-star-lantern" className="hang-a" />
        <Hanging href="#scene-lantern" className="hang-c" />
      </>
    )}
    <Ground width={width}>
      <path fill="var(--far)" d={hills(width, 236, 80, 4, 1)} />
      <path fill="var(--mid)" d={hills(width, 268, 46, 5, 3)} />
    </Ground>
  </>
);

// The Big Dipper, in the drawing's own coordinates.
const DIPPER = [
  [0, 0],
  [62, 14],
  [104, 42],
  [152, 60],
  [168, 112],
  [246, 118],
  [252, 62],
];

const Stars = ({ top, width }: DrawingProps) => (
  <>
    <svg className="scenery-sky">
      {Array.from({ length: 60 }, (_, i) => (
        <circle
          key={i}
          className={i % 4 ? undefined : "twinkle"}
          style={i % 4 ? undefined : { animationDelay: `-${i % 7}s` }}
          cx={`${round(random(i, 11) * 100)}%`}
          cy={`${round(random(i, 12) * 88)}%`}
          r={round(0.8 + random(i, 13) * 1.5)}
          fill="var(--star)"
        />
      ))}
    </svg>
    {top && (
      <svg className="scenery-dipper" viewBox="-10 -10 272 140">
        <path
          d={`M${DIPPER.map((p) => p.join(" ")).join("L")}L152 60`}
          fill="none"
          stroke="var(--line)"
          strokeWidth="1.2"
        />
        {DIPPER.map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="4" fill="#e9b949" />
        ))}
      </svg>
    )}
    <Ground width={width}>
      <path fill="var(--far)" d={mountains(width, 7, 90, 210, 1)} />
      <path fill="var(--mid)" d={mountains(width, 5, 196, 264, 5)} />
    </Ground>
  </>
);

/** A sharp ridge with peaks between the two heights, highest on the right. */
function mountains(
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

const DRAWINGS: Partial<Record<SceneId, (props: DrawingProps) => JSX.Element>> =
  {
    christmas: Christmas,
    tet: Tet,
    nature: Nature,
    midautumn: MidAutumn,
    stars: Stars,
  };

export default function Scenery({
  scene,
  top,
  wave,
  className,
}: {
  scene: SceneId;
  top: boolean;
  wave: boolean;
  className?: string;
}) {
  const Drawing = DRAWINGS[scene];
  if (!Drawing) return null;
  return (
    <div
      aria-hidden="true"
      className={cn(
        "scenery",
        `scenery-${scene}`,
        wave && "scenery-on-wave",
        className,
      )}
    >
      <Drawing top={top} width={wave ? WIDE : NORMAL} />
    </div>
  );
}
