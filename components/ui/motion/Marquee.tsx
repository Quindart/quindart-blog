import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export default function Marquee({
  items,
  className,
  reverse = false,
  separator = (
    <span className="mx-8 inline-block size-1.5 rounded-full bg-neutral-300" />
  ),
}: {
  items: string[];
  className?: string;
  reverse?: boolean;
  separator?: ReactNode;
}) {
  const row = (hidden: boolean) => (
    <ul
      className="flex shrink-0 items-center"
      aria-hidden={hidden || undefined}
    >
      {items.map((item) => (
        <li key={item} className="flex items-center whitespace-nowrap">
          {item}
          {separator}
        </li>
      ))}
    </ul>
  );
  return (
    <div
      className={cn(
        "marquee overflow-hidden",
        reverse && "marquee-reverse",
        className,
      )}
    >
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
