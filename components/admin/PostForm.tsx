"use client";

import {
  CategoryField,
  Field,
  FormCard,
  ImagePreview,
} from "@/components/admin/form-parts";
import FormActions from "@/components/admin/FormActions";
import FormError from "@/components/admin/FormError";
import HtmlEditor from "@/components/admin/HtmlEditor";
import PageHeader from "@/components/admin/PageHeader";
import { useContentForm } from "@/components/admin/useContentForm";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const EMPTY = {
  title: "",
  slug: "",
  content: "",
  excerpt: "",
  featuredImage: "",
  status: "draft",
  category: "",
  metaTitle: "",
  metaDescription: "",
  keywords: "",
};
export type PostFormValues = typeof EMPTY;

export default function PostForm({
  post,
  categories,
}: {
  post?: PostFormValues;
  categories: string[];
}) {
  const form = useContentForm({
    kind: "post",
    initial: post ?? EMPTY,
    isNew: !post,
  });
  const { values, set } = form;
  const url = post && `/api/blogs/${encodeURIComponent(post.slug)}`;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const { metaTitle, metaDescription, keywords, ...rest } = values;
    void form.save(url ? "PUT" : "POST", url ?? "/api/blogs", {
      ...rest,
      seo: { metaTitle, metaDescription, keywords: keywords.split(",") },
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <PageHeader
        sticky
        title={post ? "Edit post" : "New post"}
        description={form.dirty ? "Unsaved changes" : undefined}
      >
        <FormActions
          kind="post"
          pending={form.pending}
          existing={
            post && {
              title: post.title,
              viewHref: `/blog/${encodeURIComponent(post.slug)}`,
              deleteUrl: url!,
              onDeleted: form.leaveAfterDelete,
            }
          }
        />
      </PageHeader>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0 space-y-6">
          <FormError message={form.error} />
          <FormCard title="Article">
            <Field id="title" label="Title">
              <Input
                id="title"
                lang="vi"
                required
                value={values.title}
                onChange={(e) => form.setTitle(e.target.value)}
                className="h-12 font-display text-lg font-semibold md:text-lg"
              />
            </Field>
            <Field
              id="slug"
              label="Slug"
              hint={
                post && values.slug !== post.slug
                  ? "Links to the old address will stop working."
                  : `Address: /blog/${values.slug}`
              }
            >
              <Input
                id="slug"
                required
                value={values.slug}
                onChange={(e) => form.setSlug(e.target.value)}
              />
            </Field>
            <Field id="content" label="Content">
              <HtmlEditor
                id="content"
                value={values.content}
                onChange={(content) => set("content", content)}
              />
            </Field>
          </FormCard>
        </div>

        <div className="space-y-6">
          <FormCard title="Publishing">
            <Field
              id="status"
              label="Status"
              hint={
                values.status === "published"
                  ? "Everyone can read it."
                  : "Only you can see it."
              }
            >
              <Select
                value={values.status}
                onValueChange={(status) => set("status", status)}
              >
                <SelectTrigger id="status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <CategoryField
              value={values.category}
              categories={categories}
              onChange={(category) => set("category", category)}
            />
          </FormCard>
          <FormCard title="Card on the blog page">
            <Field id="excerpt" label="Excerpt">
              <Textarea
                id="excerpt"
                lang="vi"
                rows={3}
                value={values.excerpt}
                onChange={(e) => set("excerpt", e.target.value)}
              />
            </Field>
            <Field
              id="featuredImage"
              label="Cover image"
              hint="An https:// address or a file of this site, such as /assets/…"
            >
              <Input
                id="featuredImage"
                value={values.featuredImage}
                onChange={(e) => set("featuredImage", e.target.value)}
              />
              <ImagePreview src={values.featuredImage} />
            </Field>
          </FormCard>
          <FormCard title="Search engines">
            <Field
              id="metaTitle"
              label="Search title"
              hint="Leave empty to use the post's title."
            >
              <Input
                id="metaTitle"
                lang="vi"
                value={values.metaTitle}
                onChange={(e) => set("metaTitle", e.target.value)}
              />
            </Field>
            <Field
              id="metaDescription"
              label="Search description"
              hint="Leave empty to use the excerpt."
            >
              <Textarea
                id="metaDescription"
                lang="vi"
                rows={3}
                value={values.metaDescription}
                onChange={(e) => set("metaDescription", e.target.value)}
              />
            </Field>
            <Field
              id="keywords"
              label="Keywords"
              hint="Separate with commas. Shown as tags under the post."
            >
              <Input
                id="keywords"
                lang="vi"
                value={values.keywords}
                onChange={(e) => set("keywords", e.target.value)}
              />
            </Field>
          </FormCard>
        </div>
      </div>
    </form>
  );
}
