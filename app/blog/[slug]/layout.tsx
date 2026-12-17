import type { Metadata } from "next";
import { blogService } from "@/lib/services/blog.service";
import { siteConfig } from "@/lib/site";
import JsonLd from "@/components/shared/JsonLd";

type Props = { params: { slug: string }; children: React.ReactNode };

async function getPost(slug: string) {
  try {
    return await blogService.getPostBySlug(decodeURIComponent(slug));
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) return { title: "Bài viết" };
  const seo = (
    post as typeof post & {
      seo?: {
        metaTitle?: string;
        metaDescription?: string;
        keywords?: string[];
        canonicalUrl?: string | null;
      } | null;
    }
  ).seo;
  const title = seo?.metaTitle || post.title;
  const description =
    seo?.metaDescription || post.excerpt || siteConfig.description;
  const path = `/blog/${encodeURIComponent(post.slug)}`;
  return {
    title,
    description,
    keywords: seo?.keywords,
    alternates: { canonical: seo?.canonicalUrl || path },
    robots: post.status === "published" ? undefined : { index: false },
    openGraph: {
      type: "article",
      url: path,
      title,
      description,
      publishedTime: new Date(post.createdAt).toISOString(),
      modifiedTime: new Date(post.updatedAt).toISOString(),
      authors: [siteConfig.author],
      images: post.featuredImage ? [{ url: post.featuredImage }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: post.featuredImage ? [post.featuredImage] : undefined,
    },
  };
}

export default async function BlogDetailLayout({ params, children }: Props) {
  const post = await getPost(params.slug);
  return (
    <>
      {post && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt ?? undefined,
            image: post.featuredImage ?? undefined,
            datePublished: new Date(post.createdAt).toISOString(),
            dateModified: new Date(post.updatedAt).toISOString(),
            inLanguage: "vi-VN",
            mainEntityOfPage: `${siteConfig.url}/blog/${encodeURIComponent(post.slug)}`,
            author: {
              "@type": "Person",
              name: siteConfig.author,
              url: siteConfig.url,
            },
            publisher: { "@type": "Person", name: siteConfig.author },
          }}
        />
      )}
      {children}
    </>
  );
}
