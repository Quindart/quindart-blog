import Image from "next/image";
import { cn } from "@/lib/utils";

export default function Thumbnail({
  src,
  title,
  className,
}: {
  src?: string | null;
  title: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "relative grid h-10 w-14 shrink-0 place-items-center overflow-hidden rounded-md bg-muted font-display font-semibold text-muted-foreground",
        className,
      )}
    >
      {src ? (
        <Image src={src} alt="" fill sizes="56px" className="object-cover" />
      ) : (
        <span aria-hidden="true">{title.charAt(0).toUpperCase()}</span>
      )}
    </span>
  );
}
