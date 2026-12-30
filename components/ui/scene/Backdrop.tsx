"use client";

import Bubbles from "@/components/ui/motion/Bubbles";
import type { SceneId } from "@/lib/scene";
import { cn } from "@/lib/utils";
import Scenery from "./Scenery";
import { useScene } from "./SceneProvider";

// The scene behind one section: bubbles, a drawing, or nothing.
export default function Backdrop({
  tone = "dark",
  wave = false,
  top = true,
  scenery = true,
  scene: forced,
  className,
}: {
  /** The color of the ink: "light" for sections that are dark by design. */
  tone?: "dark" | "light";
  /** The section ends in a Wave, so the ground has to sit on top of it. */
  wave?: boolean;
  /** Draw what hangs from the top edge. */
  top?: boolean;
  /** Off for small cards, which only have room for bubbles. */
  scenery?: boolean;
  /** Shows this scene instead of the site's, for previews. */
  scene?: SceneId;
  className?: string;
}) {
  const current = useScene();
  const scene = forced ?? current;
  if (scene === "bubbles") return <Bubbles tone={tone} className={className} />;
  if (scene === "none" || !scenery) return null;
  return (
    <Scenery
      scene={scene}
      top={top}
      wave={wave}
      className={cn("-z-10", tone === "light" && "scenery-dark")}
    />
  );
}
