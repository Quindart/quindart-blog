"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { APP_NAVIGATION, isActivePath } from "@/constants/ui";

export default function MainBottomNavigation() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return (
    <nav
      aria-label="Điều hướng di động"
      className="glass fixed inset-x-4 bottom-4 z-50 flex justify-between gap-1 rounded-full border border-neutral-200 p-1.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.45)] sm:hidden"
    >
      {APP_NAVIGATION.map((item) => {
        const active = isActivePath(pathname, item.url);
        return (
          <Link
            key={item.key}
            href={item.url}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex-1 whitespace-nowrap rounded-full px-1 py-2.5 text-center text-xs font-medium transition-colors duration-300 ease-out-expo",
              active
                ? "bg-neutral-950 text-white"
                : "text-neutral-600 active:bg-neutral-100",
            )}
          >
            {item.name}
          </Link>
        );
      })}
    </nav>
  );
}
