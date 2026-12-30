import Image from "next/image";
import {
  ArrowUpRight,
  Bot,
  Code2,
  Globe2,
  MessagesSquare,
  Newspaper,
  Users,
} from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import Reveal from "@/components/ui/motion/Reveal";
import Backdrop from "@/components/ui/scene/Backdrop";

const DISCORD = "https://discord.gg/rfNQujbZ";

const areas = [
  {
    icon: Code2,
    title: "Software Engineering",
    copy: "Cùng nhau xây dựng phần mềm chất lượng, review code và chia sẻ kinh nghiệm thực chiến.",
  },
  {
    icon: Newspaper,
    title: "Blog platform",
    copy: "Xây dựng và tối ưu các nền tảng blog, quản lý nội dung, SEO.",
  },
  {
    icon: Bot,
    title: "AI & Chatbot",
    copy: "Ứng dụng các mô hình ngôn ngữ để tạo ra chatbot và công cụ thông minh.",
  },
  {
    icon: Users,
    title: "Freelance team",
    copy: "Hỗ trợ nhau trong các dự án freelance linh hoạt và sáng tạo.",
  },
];

const stats = [
  { value: "36", label: "Lập trình viên" },
  { value: "05", label: "Khu vực" },
  { value: "03", label: "Quốc gia" },
];

export default function CommunityPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Sunny Community"
        title={
          <>
            Học cùng nhau.{" "}
            <em className="accent-serif text-neutral-500">
              Lớn lên cùng nhau.
            </em>
          </>
        }
        description="Một cộng đồng nhỏ của những người đam mê công nghệ — cùng khám phá, học hỏi và phát triển."
      >
        <a
          href={DISCORD}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-dark shine"
        >
          Tham gia Discord
          <ArrowUpRight size={17} aria-hidden="true" className="btn-icon" />
        </a>
      </PageHero>

      <section className="container-page grid gap-12 pb-24 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
        <Reveal>
          <p className="eyebrow">
            <Globe2 size={14} aria-hidden="true" /> Về cộng đồng
          </p>
          <p className="mt-6 text-xl leading-9 tracking-tight text-neutral-800">
            Sunny Community quy tụ 36 lập trình viên trong các lĩnh vực software
            engineering, nền tảng blog, AI chatbot và freelance — đến từ Hà Nội,
            TP. Hồ Chí Minh, Đà Nẵng cùng các thành viên ở Đức và Mỹ.
          </p>
          <dl className="mt-10 grid grid-cols-3 border-t border-neutral-200">
            {stats.map((s) => (
              <div key={s.label} className="pt-6">
                <dt className="text-xs text-neutral-500">{s.label}</dt>
                <dd className="display mt-2 text-4xl font-semibold tabular-nums text-neutral-950">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={120}>
          <div className="shine group relative aspect-[4/3] overflow-hidden rounded-[28px] bg-neutral-100 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.45)]">
            <Image
              src="/assets/community/community.webp"
              alt="Thành viên Sunny Community"
              fill
              sizes="(max-width: 1024px) 92vw, 640px"
              className="object-cover grayscale transition duration-700 ease-out-expo group-hover:scale-105 group-hover:grayscale-0"
            />
          </div>
        </Reveal>
      </section>

      <section className="surface-dark relative isolate overflow-hidden bg-neutral-950 py-24 text-white lg:py-32">
        <div className="grid-backdrop-dark pointer-events-none absolute inset-0 -z-10" />
        <Backdrop tone="light" className="-z-10 opacity-60" />
        <div className="container-page">
          <Reveal>
            <p className="eyebrow text-neutral-500">Lĩnh vực hoạt động</p>
            <h2 className="display mt-5 max-w-2xl text-[clamp(2.25rem,5vw,4rem)] font-semibold">
              Bốn hướng đi.{" "}
              <em className="accent-serif text-neutral-500">Một tinh thần.</em>
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {areas.map(({ icon: Icon, title, copy }, i) => (
              <Reveal key={title} delay={i * 100}>
                <div className="shine group h-full rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition-[background-color,border-color,transform] duration-300 ease-out-expo hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.06]">
                  <span className="grid size-11 place-items-center rounded-full bg-white text-neutral-950 transition-transform duration-300 ease-out-expo group-hover:-rotate-12 group-hover:scale-110">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="mt-10 text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-neutral-400">
                    {copy}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-10 sm:flex-row sm:items-center">
            <p className="display text-2xl font-semibold sm:text-3xl">
              Sẵn sàng tham gia?
            </p>
            <a
              href={DISCORD}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light shine"
            >
              <MessagesSquare size={17} aria-hidden="true" />
              Vào Discord ngay
            </a>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
