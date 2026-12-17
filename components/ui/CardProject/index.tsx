"use client";
import React from "react";
import Image from "next/image";
import { ArrowUpRight, Github, Globe } from "lucide-react";
import type { Project } from "@/lib/prisma/generated";
import Reveal from "@/components/ui/motion/Reveal";

const toPlainText = (html?: string | null) =>
  (html ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/[#*_`>]/g, "")
    .replace(/\s+/g, " ")
    .trim();

function CardProject({ project, index }: { project: Project; index: number }) {
  const { title, description, images, links, createdAt } = project;
  const github = links?.find((l) => l.includes("github"));
  const site = links?.find(
    (l) => !l.includes("github") && /^https?:\/\//.test(l),
  );
  const primary = site || github;
  const year = createdAt ? new Date(createdAt).getFullYear() : null;
  const summary = toPlainText(description);

  return (
    <Reveal
      as="article"
      delay={(index % 3) * 100}
      className="group flex flex-col"
    >
      <div className="shine relative aspect-[4/3] overflow-hidden rounded-3xl bg-neutral-100">
        {images?.[0] ? (
          <Image
            src={images[0]}
            alt={`Giao diện dự án ${title}`}
            fill
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 400px"
            className="object-cover object-top grayscale-[35%] transition duration-500 ease-out-expo group-hover:scale-[1.04] group-hover:grayscale-0"
          />
        ) : (
          <span className="display grid size-full place-items-center text-5xl font-semibold text-neutral-300">
            {title.charAt(0)}
          </span>
        )}
        {primary && (
          <a
            href={primary}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Mở ${title}`}
            className="absolute bottom-4 right-4 z-10 grid size-12 place-items-center rounded-full bg-neutral-950 text-white shadow-lg transition-transform duration-300 ease-out-expo hover:scale-110 group-hover:rotate-45"
          >
            <ArrowUpRight size={20} aria-hidden="true" />
          </a>
        )}
      </div>
      <div className="mt-5 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-neutral-500">
        <span className="tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </span>
        {year && <span className="tabular-nums">{year}</span>}
      </div>
      <h2 className="display mt-2 text-2xl font-semibold text-neutral-950">
        {title}
      </h2>
      <p className="mt-2 line-clamp-3 text-sm leading-6 text-neutral-500">
        {summary || "Thông tin chi tiết đang được cập nhật."}
      </p>
      {(github || site) && (
        <div className="mt-5 flex flex-wrap gap-2">
          {site && (
            <a
              href={site}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-200 px-3.5 py-1.5 text-xs text-neutral-700 transition-colors duration-300 hover:border-neutral-950 hover:text-neutral-950"
            >
              <Globe size={14} aria-hidden="true" /> Website
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-200 px-3.5 py-1.5 text-xs text-neutral-700 transition-colors duration-300 hover:border-neutral-950 hover:text-neutral-950"
            >
              <Github size={14} aria-hidden="true" /> Mã nguồn
            </a>
          )}
        </div>
      )}
    </Reveal>
  );
}

export default React.memo(CardProject);
