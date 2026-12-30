/* eslint-disable tailwindcss/no-custom-classname */
import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Layers,
  Smartphone,
} from "lucide-react";
import Reveal from "@/components/ui/motion/Reveal";
import Backdrop from "@/components/ui/scene/Backdrop";
import Wave from "@/components/ui/motion/Wave";
import Marquee from "@/components/ui/motion/Marquee";
import Spotlight from "@/components/ui/motion/Spotlight";
import { siteConfig } from "@/lib/site";
import Writing from "./Writing";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

const stack = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "React Native",
  "Prisma",
  "React Query",
  "Tailwind CSS",
];

const values = [
  "Chỉn chu",
  "Hiệu năng",
  "Dễ mở rộng",
  "Trải nghiệm",
  "Tận tâm",
  "Rõ ràng",
];

const projects = [
  {
    number: "01",
    title: "Một nơi cho tri thức.",
    name: "Quindart Blog",
    category: "Sản phẩm cá nhân · Web",
    image: "/assets/projects/quindartBlog.webp",
    alt: "Giao diện nền tảng blog Quindart",
    description:
      "Không gian lưu lại kiến thức, chia sẻ góc nhìn kỹ thuật và kết nối những người cùng làm sản phẩm.",
    contribution:
      "Xây dựng giao diện đọc bài, quản lý nội dung và dữ liệu trong cùng một ứng dụng.",
    stack: ["Next.js", "TypeScript", "Prisma"],
  },
  {
    number: "02",
    title: "Kết nối một hành trình học tập.",
    name: "IUH · Quản lý khóa luận",
    category: "Giáo dục · Web application",
    image: "/assets/projects/education-iuh.webp",
    alt: "Giao diện hệ thống quản lý khóa luận IUH",
    description:
      "Đưa đề tài, tài liệu và tiến độ về một nơi để sinh viên và giảng viên phối hợp thuận tiện hơn.",
    contribution:
      "Phát triển quản lý nhóm, tài liệu, tiến độ và phân quyền cho từng vai trò.",
    stack: ["React", "React Query", "Node.js"],
  },
];

const principles = [
  {
    number: "01",
    title: "Bắt đầu từ người dùng",
    copy: "Hiểu ai đang sử dụng, họ cần hoàn thành điều gì và đâu là điểm gây khó khăn.",
  },
  {
    number: "02",
    title: "Chăm chút từng tương tác",
    copy: "Phản hồi rõ ràng, chuyển động vừa đủ và trải nghiệm nhất quán trên mọi màn hình.",
  },
  {
    number: "03",
    title: "Xây để còn phát triển",
    copy: "Viết code để người tiếp theo có thể hiểu, sửa và mở rộng.",
  },
];

const capabilities = [
  { icon: Layers, title: "Frontend" },
  { icon: Code2, title: "Backend" },
  { icon: Smartphone, title: "Mobile" },
];

const experience = [
  {
    title: "Web & Mobile",
    org: "AIAIVN",
    copy: "Bản đồ, GPS, iBeacon và trải nghiệm khám phá địa điểm.",
  },
  {
    title: "Phát triển sản phẩm",
    org: "Freelance",
    copy: "Nền tảng coupon, dashboard quản trị và triển khai ứng dụng.",
  },
  {
    title: "Hệ thống giáo dục",
    org: "IUH",
    copy: "Kết nối sinh viên, giảng viên và quy trình quản lý khóa luận.",
  },
];

function Eyebrow({
  index,
  children,
  dark = false,
}: {
  index: string;
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <p className={`eyebrow ${dark ? "text-neutral-500" : ""}`}>
      <span className="tabular-nums">{index}</span>
      <span
        className={`h-px w-8 ${dark ? "bg-neutral-700" : "bg-neutral-300"}`}
      />
      {children}
    </p>
  );
}

const h2 = "display mt-5 text-[clamp(2.25rem,5vw,4.25rem)] font-semibold";

export default function Portfolio() {
  return (
    <main id="main-content" data-portfolio className="overflow-x-clip">
      {/* ============================================================ HERO */}
      {/* Dark stage lit by the cursor: dots, headline and the window frame
          brighten wherever the pointer (or the idle drifting light) goes. */}
      <Spotlight
        aria-labelledby="hero-title"
        className="surface-dark relative isolate overflow-hidden bg-neutral-950 pb-36 text-white sm:pb-44"
      >
        <div className="spot-dots pointer-events-none absolute inset-0 -z-10" />
        <div className="spot-dots-lit pointer-events-none absolute inset-0 -z-10" />
        <div className="spot-glow pointer-events-none absolute inset-0 -z-10" />
        <Backdrop tone="light" wave className="-z-10 opacity-40" />
        <span aria-hidden="true" className="spot-source z-20" />

        <div className="container-page relative pt-16 text-center sm:pt-24">
          <div className="fade-up flex justify-center">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs text-neutral-300 backdrop-blur">
              <span className="relative flex size-2">
                <span className="ping-soft absolute inline-flex size-full rounded-full bg-white" />
                <span className="relative inline-flex size-2 rounded-full bg-white" />
              </span>
              Không ngừng học hỏi & xây dựng
            </span>
          </div>

          <div data-spot className="relative mx-auto mt-10 max-w-6xl">
            <h1
              id="hero-title"
              className="display text-[clamp(3.1rem,9vw,9rem)] font-semibold leading-[0.95] text-neutral-500"
            >
              <span className="line-mask">
                <span className="line-slide" style={delay(120)}>
                  Từ dòng code
                </span>
              </span>
              <span className="line-mask">
                <span className="line-slide" style={delay(240)}>
                  đến <em className="accent-serif">dấu ấn.</em>
                </span>
              </span>
            </h1>
            {/* The same words in white, revealed only inside the torch beam. */}
            <div
              aria-hidden="true"
              className="spot-reveal display pointer-events-none absolute inset-0 text-[clamp(3.1rem,9vw,9rem)] font-semibold leading-[0.95] text-white [text-shadow:0_0_40px_rgba(255,255,255,0.45)]"
            >
              <span className="line-mask">
                <span className="line-slide" style={delay(120)}>
                  Từ dòng code
                </span>
              </span>
              <span className="line-mask">
                <span className="line-slide" style={delay(240)}>
                  đến <em className="accent-serif">dấu ấn.</em>
                </span>
              </span>
            </div>
          </div>

          <p
            className="fade-up mx-auto mt-8 max-w-xl text-base leading-8 text-neutral-400 sm:text-lg"
            style={delay(420)}
          >
            Mình là Quang, một{" "}
            <strong className="font-semibold text-white">
              Software Engineer.
            </strong>{" "}
            Mình biến ý tưởng thành sản phẩm web & mobile mà người dùng nhớ đến
            — và đội ngũ dễ dàng phát triển tiếp.
          </p>
          <div
            className="fade-up mt-10 flex flex-wrap items-center justify-center gap-4"
            style={delay(520)}
          >
            <a href="#du-an" className="btn btn-light shine">
              Khám phá dự án
              <ArrowDown
                size={17}
                aria-hidden="true"
                className="btn-icon btn-icon-down"
              />
            </a>
            <a href="#lien-he" className="btn btn-ghost-dark">
              Trao đổi cùng mình
              <ArrowUpRight size={17} aria-hidden="true" className="btn-icon" />
            </a>
          </div>

          {/* Code → product window: the slogan, made visible */}
          <div
            data-spot
            className="spot-card fade-up mx-auto mt-16 max-w-5xl rounded-[24px] bg-neutral-900/70 text-left shadow-[0_60px_120px_-40px_rgba(0,0,0,0.9)] backdrop-blur sm:mt-20"
            style={delay(650)}
          >
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5">
              <span className="size-2.5 rounded-full bg-white/20" />
              <span className="size-2.5 rounded-full bg-white/20" />
              <span className="size-2.5 rounded-full bg-white/20" />
              <span className="ml-3 text-xs text-neutral-500">quang.ts</span>
              <span className="ml-auto hidden text-xs text-neutral-500 sm:inline">
                dòng code → dấu ấn
              </span>
            </div>
            <div className="grid md:grid-cols-2">
              <pre className="overflow-x-auto p-6 font-mono text-[13px] leading-7 text-neutral-400 sm:p-8">
                <code>
                  <span className="text-neutral-600">
                    {"// mỗi dòng code là một quyết định"}
                  </span>
                  {"\n"}
                  <span className="text-white">export const</span> quang = {"{"}
                  {"\n  "}role:{" "}
                  <span className="text-neutral-200">
                    &quot;Software Engineer&quot;
                  </span>
                  ,{"\n  "}focus: [
                  <span className="text-neutral-200">&quot;Web&quot;</span>,{" "}
                  <span className="text-neutral-200">&quot;Mobile&quot;</span>],
                  {"\n  "}stack: [
                  <span className="text-neutral-200">&quot;React&quot;</span>,{" "}
                  <span className="text-neutral-200">&quot;Next.js&quot;</span>,
                  {"\n          "}
                  <span className="text-neutral-200">
                    &quot;TypeScript&quot;
                  </span>
                  ,{" "}
                  <span className="text-neutral-200">&quot;Node.js&quot;</span>
                  ],
                  {"\n  "}mindset:{" "}
                  <span className="text-neutral-200">
                    &quot;Chi tiết nhỏ. Khác biệt lớn.&quot;
                  </span>
                  ,{"\n"}
                  {"};"}
                  {"\n\n"}
                  <span className="text-white">ship</span>(quang);{" "}
                  <span className="caret text-white" aria-hidden="true" />
                </code>
              </pre>
              <div className="border-t border-white/10 p-4 sm:p-6 md:border-l md:border-t-0">
                <div className="shine group relative aspect-[16/11] overflow-hidden rounded-xl bg-neutral-800">
                  <Image
                    src="/assets/projects/quindartBlog.webp"
                    alt="Giao diện Quindart Blog — một sản phẩm hoàn chỉnh"
                    fill
                    priority
                    sizes="(max-width: 768px) 90vw, 480px"
                    className="object-cover object-top opacity-90 grayscale transition duration-500 ease-out-expo group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-neutral-500">
                  <span className="inline-flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-white" /> Đã ra
                    mắt
                  </span>
                  <span>Quindart Blog</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Wave />
      </Spotlight>

      {/* ========================================================= MARQUEE */}
      <section
        aria-label="Công nghệ và giá trị"
        className="overflow-hidden border-b border-neutral-200 bg-white pb-14 pt-2"
      >
        <div className="container-page mb-8">
          <p className="eyebrow">Từ ý tưởng đến sản phẩm</p>
        </div>
        <Marquee
          items={stack}
          className="display text-[clamp(2rem,5vw,4.5rem)] font-semibold text-neutral-950"
          separator={
            <span className="mx-8 inline-block size-2.5 rotate-45 bg-neutral-300 sm:mx-12" />
          }
        />
        <Marquee
          reverse
          items={values}
          className="display text-outline mt-2 text-[clamp(2rem,5vw,4.5rem)] font-semibold text-neutral-400"
          separator={
            <span className="mx-8 inline-block size-2.5 rounded-full border border-neutral-300 sm:mx-12" />
          }
        />
      </section>

      {/* ======================================================== PROJECTS */}
      <section
        id="du-an"
        aria-labelledby="work-title"
        className="container-page scroll-mt-20 py-20 lg:py-28"
      >
        <Reveal className="mb-16 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end lg:mb-24">
          <div>
            <Eyebrow index="01">Dự án chọn lọc</Eyebrow>
            <h2 id="work-title" className={`${h2} text-neutral-950`}>
              Ý tưởng thành{" "}
              <em className="accent-serif text-neutral-400">hiện thực.</em>
            </h2>
          </div>
          <Link href="/project" className="link-underline text-neutral-950">
            Tất cả dự án <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </Reveal>

        <div className="space-y-24 lg:space-y-36">
          {projects.map((project, i) => {
            const flipped = i % 2 === 1;
            return (
              <article
                key={project.number}
                className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                <Reveal
                  className={`lg:col-span-7 ${flipped ? "lg:order-2" : ""}`}
                >
                  <Link
                    href="/project"
                    aria-label={`Khám phá ${project.name} trong danh sách dự án`}
                    className="shine group relative block aspect-[16/11] overflow-hidden rounded-[32px] bg-neutral-100 p-6 sm:p-12"
                  >
                    <div className="grid-backdrop absolute inset-0 opacity-80" />
                    <div
                      className={`relative h-full overflow-hidden rounded-2xl bg-white shadow-[0_40px_80px_-35px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-out-expo group-hover:-translate-y-2 group-hover:rotate-0 group-hover:scale-[1.02] ${flipped ? "rotate-2" : "-rotate-2"}`}
                    >
                      <Image
                        src={project.image}
                        alt={project.alt}
                        fill
                        sizes="(max-width: 1024px) 92vw, 56vw"
                        className="object-cover object-top grayscale-[35%] transition duration-500 ease-out-expo group-hover:grayscale-0"
                      />
                    </div>
                    <span className="glass absolute left-6 top-5 z-10 rounded-full border border-white/70 px-3 py-1 text-[11px] font-medium text-neutral-700">
                      {project.name}
                    </span>
                    <span className="absolute bottom-5 right-5 z-10 grid size-14 place-items-center rounded-full bg-neutral-950 text-white shadow-lg transition-transform duration-300 ease-out-expo group-hover:rotate-45 group-hover:scale-110">
                      <ArrowUpRight size={22} aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
                <Reveal
                  delay={120}
                  className={`lg:col-span-5 ${flipped ? "lg:order-1" : ""}`}
                >
                  <span
                    aria-hidden="true"
                    className="display block text-[clamp(4.5rem,9vw,8rem)] font-semibold leading-none text-neutral-950/[0.07]"
                  >
                    {project.number}
                  </span>
                  <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-neutral-500">
                    {project.category}
                  </p>
                  <h3 className="display mt-3 text-3xl font-semibold text-neutral-950 sm:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-7 text-neutral-600">
                    {project.description}
                  </p>
                  <p className="mt-4 border-l-2 border-neutral-950 pl-4 text-sm leading-6 text-neutral-500">
                    <strong className="font-medium text-neutral-950">
                      Đóng góp của mình —{" "}
                    </strong>
                    {project.contribution}
                  </p>
                  <ul
                    className="mt-6 flex flex-wrap gap-2"
                    aria-label="Công nghệ sử dụng"
                  >
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-neutral-200 px-3 py-1 text-xs text-neutral-600"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      {/* =========================================================== ABOUT */}
      <section
        id="ve-minh"
        aria-labelledby="about-title"
        className="container-page scroll-mt-20 pb-24 lg:pb-32"
      >
        <Reveal className="mb-12 border-t border-neutral-200 pt-20 lg:pt-28">
          <Eyebrow index="02">Một chút về mình</Eyebrow>
          <h2 id="about-title" className={`${h2} text-neutral-950`}>
            Tò mò để học.{" "}
            <em className="accent-serif text-neutral-400">Tận tâm để làm.</em>
          </h2>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* Portrait + quote */}
          <Reveal className="md:row-span-2 lg:col-span-2">
            <figure className="surface-dark shine group relative h-full min-h-[420px] overflow-hidden rounded-[28px] bg-neutral-900">
              <Image
                src="/assets/images/avt.webp"
                alt="Quang tập trung làm việc trong một hoạt động học tập"
                fill
                sizes="(max-width: 768px) 92vw, 50vw"
                className="object-cover grayscale transition duration-700 ease-out-expo group-hover:scale-105 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-9">
                <p className="display text-2xl font-semibold leading-snug sm:text-3xl">
                  “Mình thích khoảnh khắc một ý tưởng trở thành thứ mọi người có
                  thể thực sự sử dụng.”
                </p>
                <p className="accent-serif mt-4 text-xl text-white/70">
                  — Quang.
                </p>
              </figcaption>
            </figure>
          </Reveal>

          {/* Bio */}
          <Reveal delay={80} className="lg:col-span-2">
            <div className="card-lift flex h-full flex-col justify-between rounded-[28px] bg-neutral-100 p-7 sm:p-9">
              <p className="text-lg leading-8 text-neutral-700">
                Hành trình của mình đi qua ứng dụng web, mobile và những bài
                toán gắn với thế giới thực — từ quản lý khóa luận đến dẫn đường,
                định vị và thuyết minh theo vị trí.
              </p>
              <a
                href={siteConfig.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-dark shine mt-8 self-start"
              >
                Xem CV của mình
                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                  className="btn-icon"
                />
              </a>
            </div>
          </Reveal>

          {/* Focus */}
          <Reveal delay={160}>
            <div className="surface-dark card-lift relative h-full overflow-hidden rounded-[28px] bg-neutral-950 p-7 text-white">
              <Backdrop tone="light" scenery={false} className="opacity-70" />
              <p className="eyebrow relative text-neutral-500">Tập trung</p>
              <ul className="relative mt-6 space-y-3">
                {capabilities.map(({ icon: Icon, title }) => (
                  <li
                    key={title}
                    className="group flex items-center gap-3 text-lg font-semibold"
                  >
                    <span className="grid size-9 place-items-center rounded-full bg-white text-neutral-950 transition-transform duration-300 ease-out-expo group-hover:-rotate-12">
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    {title}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Stack */}
          <Reveal delay={240}>
            <div className="card-lift h-full rounded-[28px] border border-neutral-200 bg-white p-7">
              <p className="eyebrow">Công cụ yêu thích</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full bg-neutral-100 px-3 py-1.5 text-xs font-medium text-neutral-700 transition-colors duration-300 hover:bg-neutral-950 hover:text-white"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Experience */}
          <Reveal delay={120} className="md:col-span-2 lg:col-span-4">
            <div className="rounded-[28px] border border-neutral-200 p-7 sm:p-9">
              <p className="eyebrow">Trải nghiệm thực tế</p>
              <ul className="mt-6 grid gap-px overflow-hidden rounded-2xl bg-neutral-200 md:grid-cols-3">
                {experience.map((item) => (
                  <li
                    key={item.title}
                    className="group bg-white p-6 transition-colors duration-300 hover:bg-neutral-50"
                  >
                    <span className="inline-block rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-600 transition-colors duration-300 group-hover:bg-neutral-950 group-hover:text-white">
                      {item.org}
                    </span>
                    <h3 className="mt-4 text-lg font-semibold text-neutral-950">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-neutral-500">
                      {item.copy}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ======================================================== APPROACH */}
      <section
        id="cach-lam"
        aria-labelledby="approach-title"
        className="surface-dark relative isolate overflow-hidden bg-neutral-950 py-36 text-white sm:py-44"
      >
        <Wave flip />
        <div className="grid-backdrop-dark pointer-events-none absolute inset-0 -z-10" />
        <Backdrop tone="light" wave top={false} className="-z-10 opacity-50" />
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-28">
              <Eyebrow index="03" dark>
                Cách mình làm sản phẩm
              </Eyebrow>
              <h2 id="approach-title" className={`${h2} text-white`}>
                Chi tiết nhỏ.
                <br />
                <em className="accent-serif text-neutral-500">
                  Khác biệt lớn.
                </em>
              </h2>
              <p className="mt-6 max-w-xs text-sm leading-7 text-neutral-400">
                Một sản phẩm tốt được tạo nên từ nhiều quyết định nhỏ, có chủ
                đích.
              </p>
            </Reveal>
          </div>
          <ol className="border-t border-white/10 lg:col-span-7">
            {principles.map((item, i) => (
              <Reveal key={item.number} delay={i * 100} as="li">
                <div className="group grid grid-cols-[4rem_1fr] gap-6 border-b border-white/10 py-10 transition-[padding] duration-300 ease-out-expo hover:pl-4 sm:grid-cols-[6rem_1fr] sm:py-12">
                  <span className="accent-serif text-4xl text-neutral-600 transition-colors duration-300 group-hover:text-white sm:text-5xl">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="display text-2xl font-semibold sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-md text-[15px] leading-7 text-neutral-400 transition-colors duration-300 group-hover:text-neutral-300">
                      {item.copy}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
        <Wave fill="hsl(var(--page-neutral-50))" />
      </section>

      {/* ========================================================= WRITING */}
      <section aria-labelledby="writing-title" className="bg-neutral-50">
        <div className="container-page py-20 lg:py-28">
          <Reveal className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end lg:mb-16">
            <div>
              <Eyebrow index="04">Ghi chép từ công việc</Eyebrow>
              <h2 id="writing-title" className={`${h2} text-neutral-950`}>
                Học được.{" "}
                <em className="accent-serif text-neutral-400">Viết lại.</em>
              </h2>
            </div>
            <Link href="/blog" className="link-underline text-neutral-950">
              Tất cả bài viết <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal>
            <Writing />
          </Reveal>
        </div>
      </section>

      {/* ========================================================= CONTACT */}
      <section
        id="lien-he"
        aria-labelledby="contact-title"
        className="scroll-mt-20 bg-neutral-50 px-3 pb-3 sm:px-5 sm:pb-5"
      >
        <div className="surface-dark relative isolate overflow-hidden rounded-[32px] bg-neutral-950 px-6 py-24 text-center text-white sm:rounded-[44px] sm:py-32">
          <div className="grid-backdrop-dark pointer-events-none absolute inset-0 -z-10" />
          <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-80 w-[60rem] max-w-full -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(255,255,255,0.14),transparent_65%)]" />
          <Backdrop tone="light" className="-z-10" />
          <Reveal>
            <p className="eyebrow justify-center text-neutral-500">
              Một cuộc trò chuyện có thể là khởi đầu
            </p>
            <h2
              id="contact-title"
              className="display mx-auto mt-8 max-w-4xl text-[clamp(2.75rem,8vw,6.5rem)] font-semibold"
            >
              Cùng làm điều gì đó
              <br />
              <em className="accent-serif text-neutral-400">đáng giá.</em>
            </h2>
            <p className="mx-auto mt-8 max-w-md text-[15px] leading-7 text-neutral-400">
              Bạn đang tìm một người đồng hành cho sản phẩm, hay một thành viên
              mới cho đội ngũ? Mình rất muốn lắng nghe.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-light shine"
              >
                Kết nối qua LinkedIn
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="btn-icon"
                />
              </a>
              <a
                href={siteConfig.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost-dark"
              >
                Tải CV
                <ArrowDown
                  size={17}
                  aria-hidden="true"
                  className="btn-icon btn-icon-down"
                />
              </a>
            </div>
          </Reveal>
          <p className="accent-serif mx-auto mt-20 max-w-5xl border-t border-white/10 pt-6 text-sm text-neutral-500">
            Ý tưởng của bạn. Sự tận tâm của mình.
          </p>
        </div>
      </section>
    </main>
  );
}
