"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import useBlog from "@/hooks/useBlog";
import { cn } from "@/lib/utils";
import type { Post } from "@/types/Blog";

const formatDate = (value?: string) => {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

const coverImage = (post: Post) => ({
  src: post.featuredImage || "/assets/blogs/default.webp",
  className: cn(
    "object-cover transition duration-500 ease-out-expo group-hover:scale-105",
    post.featuredImage
      ? "grayscale-[40%] group-hover:grayscale-0"
      : "ink-image",
  ),
});

function PostRow({ post, index }: { post: Post; index: number }) {
  const date = formatDate(post.createdAt);
  return (
    <Link
      href={`/blog/${encodeURIComponent(post.slug)}`}
      className="group grid grid-cols-[5.5rem_1fr] items-center gap-4 rounded-2xl border-t border-neutral-200 p-3 transition-[background-color,box-shadow] duration-300 ease-out-expo hover:bg-white hover:shadow-[0_20px_50px_-30px_rgba(0,0,0,0.35)] sm:grid-cols-[2.5rem_9rem_1fr_2.75rem] sm:gap-6 sm:p-5"
    >
      <span className="accent-serif hidden text-lg text-neutral-400 sm:block">
        {String(index).padStart(2, "0")}
      </span>
      <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-neutral-200">
        <Image
          {...coverImage(post)}
          alt=""
          fill
          sizes="(max-width: 640px) 88px, 144px"
        />
      </span>
      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-x-3 text-[11px] uppercase tracking-[0.16em] text-neutral-500">
          <span>{post.category?.name || "Ghi chép kỹ thuật"}</span>
          {date && (
            <>
              <span className="size-1 rounded-full bg-neutral-300" />
              <time dateTime={post.createdAt}>{date}</time>
            </>
          )}
        </p>
        <h3 className="display mt-2 text-lg font-semibold text-neutral-950 sm:text-2xl">
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-neutral-500">
            {post.excerpt}
          </p>
        )}
      </div>
      <span
        aria-hidden="true"
        className="hidden size-11 place-items-center rounded-full border border-neutral-200 text-neutral-950 transition-[transform,background-color,color,border-color] duration-300 ease-out-expo group-hover:rotate-45 group-hover:border-neutral-950 group-hover:bg-neutral-950 group-hover:text-white sm:grid"
      >
        <ArrowUpRight size={18} />
      </span>
    </Link>
  );
}

function PostCard({ post }: { post: Post }) {
  const date = formatDate(post.createdAt);
  return (
    <Link
      href={`/blog/${encodeURIComponent(post.slug)}`}
      className="card-lift group flex h-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white"
    >
      <span className="shine relative block aspect-[16/10] overflow-hidden bg-neutral-100">
        <Image
          {...coverImage(post)}
          alt=""
          fill
          sizes="(max-width: 768px) 92vw, (max-width: 1280px) 46vw, 400px"
        />
      </span>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex flex-wrap items-center gap-x-3 text-[11px] uppercase tracking-[0.16em] text-neutral-500">
          <span>{post.category?.name || "Ghi chép kỹ thuật"}</span>
          {date && (
            <>
              <span className="size-1 rounded-full bg-neutral-300" />
              <time dateTime={post.createdAt}>{date}</time>
            </>
          )}
        </p>
        <h2 className="display mt-3 text-xl font-semibold text-neutral-950">
          {post.title}
        </h2>
        {post.excerpt && (
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-neutral-500">
            {post.excerpt}
          </p>
        )}
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-neutral-950">
          Đọc bài viết
          <ArrowRight
            size={16}
            aria-hidden="true"
            className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}

const pagerButton =
  "inline-flex items-center gap-2 rounded-full border border-neutral-300 px-4 py-2 text-sm transition-colors duration-300 hover:border-neutral-950 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-neutral-300";

export default function Writing({ all = false }: { all?: boolean }) {
  const { blogs, loading, error, fetchBlogs } = useBlog();
  const pageSize = all ? 6 : 3;
  const publishedPosts = blogs.filter((post) => post.status === "published");
  const pageCount = Math.max(1, Math.ceil(publishedPosts.length / pageSize));
  const [page, setPage] = useState(1);
  const posts = publishedPosts.slice((page - 1) * pageSize, page * pageSize);

  const list = useRef<HTMLDivElement>(null);
  // The pager sits below the posts, so bring the start of the new page into view.
  const goToPage = (next: number) => {
    setPage(next);
    list.current?.scrollIntoView({ block: "start" });
  };

  useEffect(() => {
    if (page > pageCount) setPage(pageCount);
  }, [page, pageCount]);

  if (loading)
    return (
      <div
        role="status"
        aria-label="Đang mở sổ ghi chép…"
        className="space-y-3"
      >
        {Array.from({ length: all ? 3 : 3 }, (_, i) => (
          <div
            key={i}
            className="h-28 animate-pulse rounded-2xl bg-neutral-200/60"
          />
        ))}
        <span className="sr-only">Đang mở sổ ghi chép…</span>
      </div>
    );
  if (error)
    return (
      <div className="rounded-3xl border border-dashed border-neutral-300 p-10 text-center text-sm text-neutral-500">
        <p>Chưa thể tải bài viết lúc này.</p>
        <button
          type="button"
          onClick={() => void fetchBlogs()}
          className="btn btn-ghost mt-5 px-5 py-2.5"
        >
          Thử lại <RotateCw size={15} aria-hidden="true" />
        </button>
      </div>
    );
  if (!posts.length)
    return (
      <p className="rounded-3xl border border-dashed border-neutral-300 p-10 text-center text-sm text-neutral-500">
        Những ghi chép mới đang được chuẩn bị. Hẹn gặp bạn ở bài viết tiếp theo.
      </p>
    );

  return (
    <div ref={list} className="scroll-mt-24">
      {all ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="-mx-3 sm:-mx-5">
          {posts.map((post, index) => (
            <PostRow
              key={post.id}
              post={post}
              index={(page - 1) * pageSize + index + 1}
            />
          ))}
        </div>
      )}
      {pageCount > 1 && (
        <nav
          className="mt-10 flex items-center justify-between gap-4 border-t border-neutral-200 pt-6"
          aria-label="Phân trang bài viết"
        >
          <button
            type="button"
            onClick={() => goToPage(page - 1)}
            disabled={page === 1}
            className={pagerButton}
          >
            <ArrowLeft size={15} aria-hidden="true" /> Trước
          </button>
          <div className="flex items-center gap-2">
            {Array.from({ length: pageCount }, (_, index) => index + 1).map(
              (pageNumber) => (
                <button
                  key={pageNumber}
                  type="button"
                  onClick={() => goToPage(pageNumber)}
                  aria-label={`Đến trang ${pageNumber}`}
                  aria-current={page === pageNumber ? "page" : undefined}
                  className={cn(
                    "grid size-9 place-items-center rounded-full text-sm tabular-nums transition-colors duration-300",
                    page === pageNumber
                      ? "bg-neutral-950 text-white"
                      : "text-neutral-600 hover:bg-neutral-200",
                  )}
                >
                  {pageNumber}
                </button>
              ),
            )}
          </div>
          <button
            type="button"
            onClick={() => goToPage(page + 1)}
            disabled={page === pageCount}
            className={pagerButton}
          >
            Sau <ArrowRight size={15} aria-hidden="true" />
          </button>
        </nav>
      )}
    </div>
  );
}
