import type { CSSProperties } from "react";
import type { SceneId } from "@/lib/scene";
import { cn } from "@/lib/utils";
import { random } from "./random";

const KINDS: Partial<
  Record<
    SceneId,
    { symbols: string[]; motion: "fall" | "rise" | "twinkle"; size: number }
  >
> = {
  christmas: { symbols: ["snow", "flake", "snow"], motion: "fall", size: 11 },
  tet: {
    symbols: ["petal-pink", "petal-gold", "petal-pink"],
    motion: "fall",
    size: 15,
  },
  nature: {
    symbols: ["leaf-green", "leaf-amber", "leaf-green", "leaf-rust"],
    motion: "fall",
    size: 18,
  },
  midautumn: { symbols: ["sky-lantern"], motion: "rise", size: 22 },
  stars: { symbols: ["sparkle"], motion: "twinkle", size: 14 },
  ocean: { symbols: ["drop"], motion: "rise", size: 13 },
  sunrise: { symbols: ["seed"], motion: "rise", size: 20 },
  sunset: { symbols: ["ember"], motion: "rise", size: 10 },
  village: { symbols: ["bamboo"], motion: "fall", size: 15 },
  city: { symbols: ["light-gold", "light-blue"], motion: "rise", size: 14 },
};

const scatter = (i: number, salt: number, min: number, max: number) =>
  Math.round(min + random(i, salt) * (max - min));

export default function Particles({
  scene,
  count = 24,
  quiet = false,
  className,
  ...props
}: {
  scene: SceneId;
  count?: number;
  /** Keeps to the edges, for pages people read. */
  quiet?: boolean;
  className?: string;
  "data-scene-overlay"?: SceneId;
}) {
  const kind = KINDS[scene];
  if (!kind) return null;

  return (
    <div
      aria-hidden="true"
      className={cn("particles", `particles-${kind.motion}`, className)}
      {...props}
    >
      {Array.from({ length: count }, (_, i) => {
        // Two of three stay near the sides, where there is less text.
        const middle = i % 3 === 2;
        // Stars stand still, so one in front of a word would stay there.
        if (middle && (quiet || kind.motion === "twinkle")) return null;
        const margin = kind.motion === "twinkle" ? 4 : quiet ? 8 : 13;
        const x = middle
          ? scatter(i, 1, 16, 84)
          : i % 3
            ? scatter(i, 1, 99 - margin, 98)
            : scatter(i, 1, 0, margin);
        const seconds = scatter(i, 2, 13, 26);
        return (
          <span
            key={i}
            className="particle"
            style={
              {
                "--x": `${x}%`,
                "--y": `${scatter(i, 3, 6, 92)}%`,
                "--s": `${scatter(i, 4, kind.size * 0.7, kind.size * 1.4)}px`,
                "--d": `${seconds}s`,
                "--delay": `-${scatter(i, 5, 0, seconds)}s`,
                "--drift": `${scatter(i, 6, -70, 70)}px`,
                "--sway": `${scatter(i, 7, 3, 6)}s`,
                "--turn": `${scatter(i, 8, 20, 160)}deg`,
              } as CSSProperties
            }
          >
            <svg>
              <use href={`#scene-${kind.symbols[i % kind.symbols.length]}`} />
            </svg>
          </span>
        );
      })}
      {scene === "stars" && <span className="shooting-star" />}
    </div>
  );
}
