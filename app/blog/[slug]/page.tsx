/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import useBlog from "@/hooks/useBlog";
import Backdrop from "@/components/ui/scene/Backdrop";
import Wave from "@/components/ui/motion/Wave";
import { siteConfig } from "@/lib/site";

const formatDate = (value?: string) => {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

const readingTime = (html?: string) => {
  const words = (html ?? "")
    .replace(/<[^>]*>/g, " ")
    .trim()
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
};

export default function BlogDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { blog, loading, fetchBlogBySlug } = useBlog();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (slug) fetchBlogBySlug(slug);
  }, [slug]);

  const date = formatDate(blog?.createdAt);

  return (
    <main id="main-content" className="relative">
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-neutral-950"
        style={{ scaleX }}
      />

      <header className="relative isolate overflow-hidden bg-gradient-to-b from-white to-neutral-100 pb-28 pt-12 sm:pb-36 sm:pt-16">
        <div className="grid-backdrop pointer-events-none absolute inset-0 -z-10" />
        <Backdrop wave className="-z-10" />
        <div className="mx-auto max-w-3xl px-5 sm:px-8 lg:max-w-4xl xl:max-w-5xl">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 text-sm text-neutral-600 transition-colors duration-300 hover:text-neutral-950"
          >
            <ArrowLeft
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 ease-out-expo group-hover:-translate-x-1"
            />
            Tất cả bài viết
          </Link>

          {blog ? (
            <>
              <p className="eyebrow fade-up mt-10 flex-wrap">
                <span>{blog.category?.name || "Ghi chép kỹ thuật"}</span>
                <span className="size-1 rounded-full bg-neutral-300" />
                <span>{readingTime(blog.content)} phút đọc</span>
              </p>
              <h1
                className="display fade-up mt-5 text-[clamp(2.25rem,5.5vw,4rem)] font-semibold text-neutral-950"
                style={{ "--delay": "100ms" } as React.CSSProperties}
              >
                {blog.title}
              </h1>
              {blog.excerpt && (
                <p
                  className="fade-up mt-6 text-lg leading-8 text-neutral-600"
                  style={{ "--delay": "200ms" } as React.CSSProperties}
                >
                  {blog.excerpt}
                </p>
              )}
              <div
                className="fade-up mt-8 flex items-center gap-3 text-sm"
                style={{ "--delay": "300ms" } as React.CSSProperties}
              >
                <span className="relative size-10 overflow-hidden rounded-full bg-neutral-200">
                  <Image
                    src="/assets/images/avt.webp"
                    alt=""
                    fill
                    sizes="40px"
                    className="object-cover grayscale"
                  />
                </span>
                <span>
                  <span className="block font-medium text-neutral-950">
                    {blog.author?.name || siteConfig.author}
                  </span>
                  {date && (
                    <time
                      dateTime={blog.createdAt}
                      className="text-neutral-500"
                    >
                      {date}
                    </time>
                  )}
                </span>
              </div>
            </>
          ) : loading ? (
            <div role="status" className="mt-10 animate-pulse space-y-4">
              <div className="h-4 w-40 rounded-full bg-neutral-200" />
              <div className="h-12 w-full rounded-2xl bg-neutral-200" />
              <div className="h-12 w-2/3 rounded-2xl bg-neutral-200" />
              <span className="sr-only">Đang tải bài viết…</span>
            </div>
          ) : (
            <div className="mt-10">
              <h1 className="display text-4xl font-semibold text-neutral-950">
                Không tìm thấy bài viết.
              </h1>
              <p className="mt-4 text-neutral-600">
                Bài viết có thể đã được di chuyển hoặc chưa được công khai.
              </p>
            </div>
          )}
        </div>
        <Wave />
      </header>

      {blog && (
        <article className="mx-auto max-w-3xl px-5 pb-24 sm:px-8 lg:max-w-4xl xl:max-w-5xl">
          {blog.featuredImage && (
            <div className="relative -mt-16 mb-14 aspect-[16/9] overflow-hidden rounded-[24px] bg-neutral-100 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.45)] sm:-mt-24">
              <Image
                src={blog.featuredImage}
                alt={blog.title}
                fill
                priority
                sizes="(max-width: 768px) 92vw, (max-width: 1280px) 896px, 1024px"
                className="object-cover"
              />
            </div>
          )}
          <div
            className="article-content"
            dangerouslySetInnerHTML={{ __html: blog.content ?? "" }}
          />
          {!!blog.seo?.keywords?.length && (
            <ul
              className="mt-14 flex flex-wrap gap-2 border-t border-neutral-200 pt-8"
              aria-label="Từ khóa"
            >
              {blog.seo.keywords.map((keyword) => (
                <li
                  key={keyword}
                  className="rounded-full border border-neutral-200 px-3 py-1 text-xs text-neutral-600"
                >
                  #{keyword}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 surface-dark rounded-3xl bg-neutral-950 p-8 text-white sm:flex-row sm:items-center sm:p-10">
            <p className="display text-2xl font-semibold">
              Có ý tưởng muốn trao đổi?
            </p>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light shine"
            >
              Kết nối qua LinkedIn
              <ArrowUpRight size={17} aria-hidden="true" className="btn-icon" />
            </a>
          </div>
        </article>
      )}
    </main>
  );
}
