"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { APP_NAVIGATION, isActivePath } from "@/constants/ui";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Quindart — về trang chủ"
      className={cn(
        "display group inline-flex items-baseline text-xl font-semibold text-neutral-950 transition-colors duration-300",
        className,
      )}
    >
      Quindart
      <span className="ml-0.5 inline-block size-1.5 rounded-full bg-current transition-transform duration-300 ease-out-expo group-hover:scale-150" />
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      // The homepage hero is dark: keep the bar dark until we scroll past it.
      const hero = document.getElementById("hero-title")?.closest("section");
      setPastHero(!hero || hero.getBoundingClientRect().bottom < 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const dark = pathname === "/" && !pastHero;

  // Admin has its own chrome.
  if (pathname?.startsWith("/admin")) return null;

  return (
    <>
      <a
        href="#main-content"
        className="fixed left-3 top-3 z-[60] -translate-y-32 rounded-full bg-neutral-950 px-5 py-3 text-sm text-white transition-transform duration-300 focus:translate-y-0"
      >
        Đến nội dung chính
      </a>
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-[background-color,border-color,box-shadow] duration-300 ease-out-expo",
          dark
            ? "surface-dark border-b border-white/10 bg-neutral-950/80 backdrop-blur-xl"
            : scrolled
              ? "glass border-b border-neutral-200/80 shadow-[0_8px_30px_-20px_rgba(0,0,0,0.35)]"
              : "border-b border-transparent bg-white",
        )}
      >
        <div
          className={cn(
            "container-page flex items-center justify-between gap-6 transition-[height] duration-300 ease-out-expo",
            scrolled ? "h-16" : "h-20",
          )}
        >
          <Logo className={dark ? "text-white" : undefined} />
          <nav
            aria-label="Điều hướng chính"
            className={cn(
              "hidden items-center gap-1 rounded-full border p-1 transition-colors duration-300 sm:flex",
              dark
                ? "border-white/10 bg-white/[0.04]"
                : "border-neutral-200 bg-white/70",
            )}
          >
            {APP_NAVIGATION.map((item) => {
              const active = isActivePath(pathname, item.url);
              return (
                <Link
                  key={item.key}
                  href={item.url}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm transition-colors duration-300 ease-out-expo",
                    active
                      ? dark
                        ? "bg-white text-neutral-950"
                        : "bg-neutral-950 text-white"
                      : dark
                        ? "text-neutral-400 hover:bg-white/10 hover:text-white"
                        : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950",
                  )}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>
          <Link
            href="/#lien-he"
            className={cn(
              "btn shine px-5 py-2.5 text-[13px]",
              dark ? "btn-light" : "btn-dark",
            )}
          >
            Liên hệ
            <ArrowUpRight size={16} className="btn-icon" aria-hidden="true" />
          </Link>
        </div>
      </header>
    </>
  );
}
