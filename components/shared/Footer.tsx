"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { APP_NAVIGATION } from "@/constants/ui";
import { siteConfig } from "@/lib/site";

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="surface-dark relative overflow-hidden bg-neutral-950 text-neutral-400">
      <div className="grid-backdrop-dark pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-page relative pb-10 pt-20">
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="eyebrow text-neutral-500">Quindart Studio</p>
            <p className="display mt-5 max-w-sm text-3xl font-semibold text-white">
              Từ dòng code{" "}
              <span className="accent-serif text-neutral-400">đến dấu ấn.</span>
            </p>
          </div>
          <div>
            <p className="eyebrow text-neutral-500">Khám phá</p>
            <ul className="mt-5 space-y-3 text-sm">
              {APP_NAVIGATION.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.url}
                    className="transition-colors duration-300 hover:text-white"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-neutral-500">Kết nối</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-neutral-300 hover:text-white"
                >
                  LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-neutral-300 hover:text-white"
                >
                  Curriculum Vitae <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="display select-none whitespace-nowrap pt-10 text-[clamp(3.5rem,17vw,15rem)] font-semibold leading-[0.85] text-white/[0.06]"
        >
          Quindart.
        </p>

        <div className="mt-8 flex flex-col-reverse items-start justify-between gap-4 text-xs sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.author}. All rights
            reserved.
          </p>
          <a
            href="#"
            className="group inline-flex items-center gap-2 transition-colors duration-300 hover:text-white"
          >
            Lên đầu trang
            <span className="grid size-8 place-items-center rounded-full border border-white/15 transition-transform duration-300 ease-out-expo group-hover:-translate-y-1">
              <ArrowUp size={14} aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
