import type { Metadata } from "next";
import Portfolio from "@/components/containers/home/portfolio/Portfolio";
import JsonLd from "@/components/shared/JsonLd";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: siteConfig.title },
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      description: siteConfig.description,
      inLanguage: "vi-VN",
      publisher: { "@id": `${siteConfig.url}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: siteConfig.author,
      alternateName: "Quang",
      jobTitle: siteConfig.jobTitle,
      url: siteConfig.url,
      image: `${siteConfig.url}/assets/images/avt.webp`,
      sameAs: [siteConfig.linkedin],
      knowsAbout: [
        "React",
        "Next.js",
        "TypeScript",
        "Node.js",
        "React Native",
        "Prisma",
      ],
    },
  ],
};

export default function Page() {
  return (
    <>
      <JsonLd data={structuredData} />
      <Portfolio />
    </>
  );
}
