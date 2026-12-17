import type { ReactNode } from "react";
import Bubbles from "@/components/ui/motion/Bubbles";
import Wave from "@/components/ui/motion/Wave";

export default function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-white to-neutral-100 pb-28 pt-14 sm:pb-36 sm:pt-20">
      <div className="grid-backdrop pointer-events-none absolute inset-0 -z-10" />
      <Bubbles className="-z-10" />
      <div className="container-page">
        <p className="eyebrow fade-up">
          <span className="h-px w-8 bg-neutral-300" />
          {eyebrow}
        </p>
        <h1
          className="display fade-up mt-6 max-w-4xl text-[clamp(2.75rem,7vw,5.5rem)] font-semibold text-neutral-950"
          style={{ "--delay": "100ms" } as React.CSSProperties}
        >
          {title}
        </h1>
        {description && (
          <p
            className="fade-up mt-6 max-w-xl text-base leading-8 text-neutral-600 sm:text-lg"
            style={{ "--delay": "200ms" } as React.CSSProperties}
          >
            {description}
          </p>
        )}
        {children && (
          <div
            className="fade-up mt-10"
            style={{ "--delay": "300ms" } as React.CSSProperties}
          >
            {children}
          </div>
        )}
      </div>
      <Wave fill="#ffffff" />
    </section>
  );
}
