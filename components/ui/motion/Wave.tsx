import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

// One wave period repeated twice so a -50% translate loops seamlessly.
const PATH =
  "M0 60 C 150 20 300 20 450 60 S 750 100 900 60 S 1200 20 1350 60 S 1650 100 1800 60 V120 H0 Z";

export default function Wave({
  fill = "hsl(var(--page-white))",
  className,
  flip = false,
}: {
  fill?: string;
  className?: string;
  flip?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 h-20 overflow-hidden sm:h-28",
        flip ? "top-0 rotate-180" : "bottom-0",
        className,
      )}
    >
      {[
        { opacity: 0.3, d: "18s", y: "14px" },
        { opacity: 0.55, d: "12s", y: "6px" },
        { opacity: 1, d: "22s", y: "-6px" },
      ].map((layer, i) => (
        <svg
          key={i}
          className="wave"
          viewBox="0 0 1800 120"
          preserveAspectRatio="none"
          style={
            {
              "--d": layer.d,
              opacity: layer.opacity,
              bottom: layer.y,
              animationDirection: i === 1 ? "reverse" : "normal",
            } as CSSProperties
          }
        >
          <path d={PATH} fill={fill} />
        </svg>
      ))}
    </div>
  );
}
