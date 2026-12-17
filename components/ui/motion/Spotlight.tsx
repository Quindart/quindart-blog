"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Cursor "torch": tracks the pointer (with smoothing) and writes
 * --lx / --ly (px, relative to each element) on the section and on every
 * descendant marked [data-spot]. CSS masks/gradients read those vars to
 * light up whatever sits under the cursor. When the pointer is idle (or on
 * touch screens) the light drifts slowly on its own.
 */
export default function Spotlight({
  children,
  className,
  ...rest
}: {
  children: ReactNode;
  className?: string;
} & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = [
      root,
      ...Array.from(root.querySelectorAll<HTMLElement>("[data-spot]")),
    ];

    let raf = 0;
    let visible = true;
    let lastMove = -Infinity;
    const start = performance.now();
    const rect0 = root.getBoundingClientRect();
    const target = {
      x: rect0.left + rect0.width / 2,
      y: rect0.top + rect0.height * 0.35,
    };
    const pos = { ...target };

    const paint = () => {
      for (const el of targets) {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--lx", `${pos.x - r.left}px`);
        el.style.setProperty("--ly", `${pos.y - r.top}px`);
      }
    };

    const tick = (now: number) => {
      if (!calm && now - lastMove > 2500) {
        // Idle drift — a slow Lissajous path over the upper part of the hero.
        const r = root.getBoundingClientRect();
        const t = (now - start) / 1000;
        target.x = r.left + r.width * (0.5 + 0.3 * Math.sin(t * 0.45));
        target.y = r.top + r.height * (0.32 + 0.14 * Math.sin(t * 0.7 + 1));
      }
      const k = calm ? 1 : 0.14;
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;
      paint();
      raf = visible && !calm ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      lastMove = performance.now();
      if (calm) {
        pos.x = target.x;
        pos.y = target.y;
        paint();
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf && !calm) raf = requestAnimationFrame(tick);
    });
    io.observe(root);
    root.addEventListener("pointermove", onMove);
    paint();
    if (!calm) raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      root.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section ref={ref} className={cn("spotlight", className)} {...rest}>
      {children}
    </section>
  );
}
