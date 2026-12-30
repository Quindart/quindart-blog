"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { useUnsavedWarning } from "@/components/admin/form-parts";
import { send } from "@/lib/admin-fetch";
import { slugify } from "@/lib/content-input";

// What the post and project forms share: field values, the slug that follows the title,
// saving, and where to go afterwards.
export function useContentForm<V extends { title: string; slug: string }>({
  kind,
  initial,
  isNew,
}: {
  kind: "post" | "project";
  initial: V;
  isNew: boolean;
}) {
  const router = useRouter();
  const [values, setValues] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [slugEdited, setSlugEdited] = useState(!isNew);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const list = `/admin/dashboard/${kind}s`;

  const dirty = JSON.stringify(values) !== JSON.stringify(saved);
  useUnsavedWarning(dirty && !pending);

  const set = <K extends keyof V>(key: K, value: V[K]) =>
    setValues((current) => ({ ...current, [key]: value }));

  const setTitle = (title: string) =>
    setValues((current) => ({
      ...current,
      title,
      slug: slugEdited ? current.slug : slugify(title),
    }));

  const setSlug = (slug: string) => {
    setSlugEdited(true);
    set("slug", slug as V["slug"]);
  };

  async function save(method: "POST" | "PUT", url: string, body: unknown) {
    setPending(true);
    setError("");
    try {
      const { slug } = await send(method, url, body);
      setSaved(values);
      const name = kind === "post" ? "Post" : "Project";
      toast.success(`${name} ${isNew ? "created" : "saved"}`);
      if (isNew) router.push(list);
      else router.replace(`${list}/${encodeURIComponent(slug)}/edit`);
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
      window.scrollTo({ top: 0 });
    }
    setPending(false);
  }

  function leaveAfterDelete() {
    setSaved(values);
    router.push(list);
    router.refresh();
  }

  return {
    values,
    set,
    setTitle,
    setSlug,
    save,
    leaveAfterDelete,
    pending,
    error,
    dirty,
  };
}
