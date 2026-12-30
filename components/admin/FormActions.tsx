"use client";

import { useState } from "react";
import { ArrowUpRight, Loader2, Trash2 } from "lucide-react";
import DeleteDialog from "@/components/admin/DeleteDialog";
import { Button } from "@/components/ui/button";

export default function FormActions({
  kind,
  pending,
  existing,
}: {
  kind: "post" | "project";
  pending: boolean;
  /** Set when editing something that is already stored. */
  existing?: {
    title: string;
    viewHref: string;
    deleteUrl: string;
    onDeleted: () => void;
  };
}) {
  const [deleting, setDeleting] = useState(false);
  return (
    <>
      {existing && (
        <>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={`Delete ${kind}`}
            onClick={() => setDeleting(true)}
            className="text-muted-foreground hover:text-destructive"
          >
            <Trash2 aria-hidden="true" />
          </Button>
          <Button variant="outline" asChild className="hidden sm:inline-flex">
            <a href={existing.viewHref} target="_blank">
              View <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
          <DeleteDialog
            open={deleting}
            onOpenChange={setDeleting}
            title={existing.title}
            url={existing.deleteUrl}
            onDeleted={existing.onDeleted}
          />
        </>
      )}
      <Button type="submit" disabled={pending}>
        {pending && <Loader2 className="animate-spin" aria-hidden="true" />}
        {existing ? "Save changes" : `Create ${kind}`}
      </Button>
    </>
  );
}
