import { cn } from "@/lib/utils";

export default function PageHeader({
  title,
  description,
  sticky = false,
  children,
}: {
  title: string;
  description?: string;
  /** Keeps the title and buttons in reach while a long form scrolls. */
  sticky?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "mb-8 flex flex-wrap items-end justify-between gap-4",
        sticky &&
          "glass sticky top-16 z-30 -mx-4 -mt-4 mb-6 items-center border-b px-4 py-3 md:-mx-8 md:-mt-8 md:px-8 md:py-4",
      )}
    >
      <div className="min-w-0">
        <h1
          className={cn(
            "font-display font-semibold tracking-tight",
            sticky ? "text-2xl" : "text-3xl",
          )}
        >
          {title}
        </h1>
        {description && (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}
