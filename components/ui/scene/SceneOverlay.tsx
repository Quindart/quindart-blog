"use client";

import { usePathname } from "next/navigation";
import Particles from "./Particles";
import { useScene } from "./SceneProvider";

// The layer that falls or rises over the whole public site.
export default function SceneOverlay() {
  const scene = useScene();
  const pathname = usePathname() ?? "";
  if (pathname.startsWith("/admin")) return null;
  return (
    <Particles
      scene={scene}
      data-scene-overlay={scene}
      quiet={pathname.startsWith("/blog/")}
      className="fixed z-40"
    />
  );
}
