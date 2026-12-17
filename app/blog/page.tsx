import type { Metadata } from "next";
import Writing from "@/components/containers/home/portfolio/Writing";
import PageHero from "@/components/shared/PageHero";

export const metadata: Metadata = {
  title: "Ghi chép từ công việc",
  description:
    "Những điều Quang học được khi xây dựng sản phẩm và giải quyết bài toán kỹ thuật: React, Next.js, TypeScript, Node.js, kiến trúc hệ thống.",
  alternates: { canonical: "/blog" },
  openGraph: { url: "/blog", title: "Ghi chép từ công việc | Quindart" },
};

export default function BlogPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Blog"
        title="Ghi chép từ công việc"
        description="Những điều mình học được khi xây dựng sản phẩm và giải quyết bài toán kỹ thuật."
      />
      <div className="container-page pb-24 lg:pb-32">
        <Writing all />
      </div>
    </main>
  );
}
