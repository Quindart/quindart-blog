"use client";

import {
  CategoryField,
  Field,
  FormCard,
  ImagePreview,
} from "@/components/admin/form-parts";
import FormActions from "@/components/admin/FormActions";
import FormError from "@/components/admin/FormError";
import PageHeader from "@/components/admin/PageHeader";
import { useContentForm } from "@/components/admin/useContentForm";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const EMPTY = {
  title: "",
  slug: "",
  description: "",
  images: "",
  links: "",
  category: "",
};
export type ProjectFormValues = typeof EMPTY;

export default function ProjectForm({
  project,
  categories,
}: {
  project?: ProjectFormValues & { id: number };
  categories: string[];
}) {
  const { id, ...initial } = project ?? { ...EMPTY, id: undefined };
  const form = useContentForm({ kind: "project", initial, isNew: !project });
  const { values, set } = form;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void form.save(project ? "PUT" : "POST", "/api/projects", {
      ...values,
      id,
      images: values.images.split("\n"),
      links: values.links.split("\n"),
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <PageHeader
        sticky
        title={project ? "Edit project" : "New project"}
        description={form.dirty ? "Unsaved changes" : undefined}
      >
        <FormActions
          kind="project"
          pending={form.pending}
          existing={
            project && {
              title: project.title,
              viewHref: "/project",
              deleteUrl: `/api/projects?id=${id}`,
              onDeleted: form.leaveAfterDelete,
            }
          }
        />
      </PageHeader>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0 space-y-6">
          <FormError message={form.error} />
          <FormCard title="Project">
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
            <Field id="slug" label="Slug">
              <Input
                id="slug"
                required
                value={values.slug}
                onChange={(e) => form.setSlug(e.target.value)}
              />
            </Field>
            <Field
              id="description"
              label="Description"
              hint="The project card shows the first three lines, without formatting."
            >
              <Textarea
                id="description"
                lang="vi"
                required
                rows={10}
                value={values.description}
                onChange={(e) => set("description", e.target.value)}
                className="leading-7"
              />
            </Field>
          </FormCard>
        </div>

        <div className="space-y-6">
          <FormCard title="Details">
            <CategoryField
              value={values.category}
              categories={categories}
              onChange={(category) => set("category", category)}
            />
            <Field
              id="links"
              label="Links"
              hint="One per line. A GitHub address becomes the source link, the other one the website."
            >
              <Textarea
                id="links"
                rows={3}
                value={values.links}
                onChange={(e) => set("links", e.target.value)}
              />
            </Field>
          </FormCard>
          <FormCard title="Images">
            <Field
              id="images"
              label="Image addresses"
              hint="One per line. The first is the cover. Use https:// or a file of this site, such as /assets/…"
            >
              <Textarea
                id="images"
                rows={3}
                value={values.images}
                onChange={(e) => set("images", e.target.value)}
              />
              <ImagePreview src={values.images.split("\n")[0].trim()} />
            </Field>
          </FormCard>
        </div>
      </div>
    </form>
  );
}
