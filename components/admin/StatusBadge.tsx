import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function StatusBadge({ status }: { status: string }) {
  const published = status === "published";
  return (
    <Badge
      variant="outline"
      className="gap-1.5 whitespace-nowrap bg-background font-medium"
    >
      <span
        aria-hidden="true"
        className={cn(
          "size-1.5 rounded-full",
          published ? "bg-emerald-500" : "bg-amber-500",
        )}
      />
      {published ? "Published" : "Draft"}
    </Badge>
  );
}
