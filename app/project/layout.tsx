import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dự án",
  description:
    "Tuyển tập dự án web & mobile do Quang xây dựng — từ nền tảng blog, hệ thống quản lý giáo dục đến ứng dụng thương mại.",
  alternates: { canonical: "/project" },
  openGraph: { url: "/project", title: "Dự án | Quindart" },
};

export default function ProjectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
