// Checks what the admin forms send before it reaches the database. No server imports:
// the forms use slugify and the types too.

export const POST_STATUSES = ["draft", "published"] as const;
export type PostStatus = (typeof POST_STATUSES)[number];

export interface SeoInput {
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
}

export interface PostInput {
  title: string;
  slug: string;
  content: string;
  excerpt: string | null;
  featuredImage: string | null;
  status: PostStatus;
  category: string | null;
  seo: SeoInput;
}

export interface ProjectInput {
  title: string;
  slug: string;
  description: string;
  images: string[];
  links: string[];
  category: string | null;
}

type Parsed<T> =
  { data: T; error?: undefined } | { data?: undefined; error: string };

export function slugify(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const text = (value: unknown) =>
  typeof value === "string" ? value.trim() : "";
const list = (value: unknown) =>
  Array.isArray(value) ? value.map(text).filter(Boolean) : [];

// next/image only loads https images and files of this site; anything else breaks the page.
const isImage = (value: string) =>
  /^\/(?!\/)/.test(value) ||
  (value.startsWith("https://") && URL.canParse(value));
// Links become an href, so a javascript: address must never get through.
const isLink = (value: string) =>
  /^https?:\/\//.test(value) && URL.canParse(value);

function titleAndSlugError(title: string, slug: string) {
  if (!title) return "Title is required";
  if (!slug) return "Slug is required";
  // Slugs written before this check may contain other letters, so only refuse what breaks a URL.
  if (/[\s/?#%\\]/.test(slug))
    return "Slug cannot contain spaces, / ? # % or \\";
  return null;
}

export function parsePost(body: any): Parsed<PostInput> {
  const data: PostInput = {
    title: text(body?.title),
    slug: text(body?.slug),
    content: text(body?.content),
    excerpt: text(body?.excerpt) || null,
    featuredImage: text(body?.featuredImage) || null,
    status: body?.status ?? "draft",
    category: text(body?.category) || null,
    seo: {
      metaTitle: text(body?.seo?.metaTitle),
      metaDescription: text(body?.seo?.metaDescription),
      keywords: list(body?.seo?.keywords),
    },
  };
  const error = titleAndSlugError(data.title, data.slug);
  if (error) return { error };
  if (!data.content) return { error: "Content is required" };
  if (!POST_STATUSES.includes(data.status)) return { error: "Unknown status" };
  if (data.featuredImage && !isImage(data.featuredImage))
    return { error: "Cover image must start with https:// or /" };
  return { data };
}

export function parseProject(body: any): Parsed<ProjectInput> {
  const data: ProjectInput = {
    title: text(body?.title),
    slug: text(body?.slug),
    description: text(body?.description),
    images: list(body?.images),
    links: list(body?.links),
    category: text(body?.category) || null,
  };
  const error = titleAndSlugError(data.title, data.slug);
  if (error) return { error };
  if (!data.description) return { error: "Description is required" };
  if (!data.images.every(isImage))
    return { error: "Every image must start with https:// or /" };
  if (!data.links.every(isLink))
    return { error: "Every link must start with http:// or https://" };
  return { data };
}
