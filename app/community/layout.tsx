import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cộng đồng Sunny",
  description:
    "Sunny Community — nơi các lập trình viên cùng khám phá, học hỏi và phát triển: software engineering, blog platform, AI chatbot và freelance.",
  alternates: { canonical: "/community" },
  openGraph: { url: "/community", title: "Cộng đồng Sunny | Quindart" },
};

export default function CommunityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
