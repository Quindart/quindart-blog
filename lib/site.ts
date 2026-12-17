export const siteConfig = {
  name: "Quindart",
  title: "Quang — Software Engineer | Quindart",
  description:
    "Portfolio của Lê Minh Quang — Software Engineer xây dựng sản phẩm web & mobile chỉn chu: React, Next.js, TypeScript, Node.js, React Native.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
    /\/$/,
    "",
  ),
  locale: "vi_VN",
  author: "Lê Minh Quang",
  jobTitle: "Software Engineer",
  linkedin: "https://www.linkedin.com/in/minh-quang-le-76410730a/",
  cv: "/pdf/LeMinhQuang_Fullstack_CV.pdf",
  keywords: [
    "Lê Minh Quang",
    "Quindart",
    "Software Engineer",
    "Fullstack Developer",
    "Frontend Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "React Native",
    "Portfolio",
    "Blog lập trình",
  ],
} as const;
