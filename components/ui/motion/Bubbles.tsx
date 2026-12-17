import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

// Deterministic presets so server and client render the same markup.
const BUBBLES = [
  { x: "6%", s: 18, d: 16, delay: 0, drift: 30, o: 0.7 },
  { x: "14%", s: 42, d: 22, delay: 4, drift: -20, o: 0.55 },
  { x: "23%", s: 12, d: 13, delay: 7, drift: 18, o: 0.8 },
  { x: "35%", s: 28, d: 19, delay: 2, drift: -26, o: 0.6 },
  { x: "48%", s: 9, d: 12, delay: 9, drift: 14, o: 0.8 },
  { x: "57%", s: 54, d: 26, delay: 5, drift: 32, o: 0.45 },
  { x: "66%", s: 16, d: 15, delay: 1, drift: -16, o: 0.75 },
  { x: "75%", s: 34, d: 21, delay: 8, drift: 22, o: 0.55 },
  { x: "84%", s: 11, d: 14, delay: 3, drift: -12, o: 0.8 },
  { x: "92%", s: 24, d: 18, delay: 6, drift: 20, o: 0.6 },
];

export default function Bubbles({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("bubbles", tone === "light" && "bubbles-light", className)}
    >
      {BUBBLES.map((b, i) => (
        <span
          key={i}
          className="bubble"
          style={
            {
              "--x": b.x,
              "--s": `${b.s}px`,
              "--d": `${b.d}s`,
              "--delay": `-${b.delay}s`,
              "--drift": `${b.drift}px`,
              "--o": b.o,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
