"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import FormError from "@/components/admin/FormError";
import { send } from "@/lib/admin-fetch";
import { THEMES, type ThemeId } from "@/lib/theme";
import { cn } from "@/lib/utils";

// A small drawing of the home page. It only uses theme colors, so it recolors with the card.
function Preview() {
  return (
    <span
      aria-hidden="true"
      className="block overflow-hidden rounded-lg border border-neutral-200 bg-white"
    >
      <span className="flex items-center justify-between px-3 py-2">
        <span className="h-1.5 w-8 rounded-full bg-neutral-950" />
        <span className="h-1.5 w-12 rounded-full bg-neutral-300" />
      </span>
      <span className="block space-y-1.5 px-3 pb-4 pt-3">
        <span className="block h-3 w-3/4 rounded-full bg-neutral-950" />
        <span className="block h-1.5 w-1/2 rounded-full bg-neutral-400" />
        <span className="block h-4 w-12 translate-y-1 rounded-full bg-neutral-950" />
      </span>
      <span className="grid grid-cols-3 gap-1.5 bg-neutral-100 p-3">
        <span className="h-8 rounded bg-neutral-300" />
        <span className="h-8 rounded bg-neutral-200" />
        <span className="h-8 rounded bg-neutral-500" />
      </span>
    </span>
  );
}

export default function ThemePicker({ current }: { current: ThemeId }) {
  const router = useRouter();
  const [saving, setSaving] = useState<ThemeId | null>(null);
  const [error, setError] = useState("");

  async function apply(theme: ThemeId) {
    setSaving(theme);
    setError("");
    try {
      await send("PUT", "/api/settings/theme", { theme });
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
    }
    setSaving(null);
  }

  return (
    <div className="space-y-4">
      <FormError message={error} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {THEMES.map((theme) => {
          const active = theme.id === current;
          return (
            // data-theme scopes the theme's colors to this card, so the preview shows the real palette.
            <button
              key={theme.id}
              type="button"
              data-theme={theme.id}
              aria-pressed={active}
              disabled={saving !== null}
              onClick={() => apply(theme.id)}
              className={cn(
                "relative rounded-2xl border bg-white p-3 text-left text-neutral-950 transition duration-300 ease-out-expo disabled:opacity-60",
                active
                  ? "border-neutral-950 ring-1 ring-neutral-950"
                  : "border-neutral-200 hover:-translate-y-0.5 hover:border-neutral-400",
              )}
            >
              <Preview />
              <span className="flex items-start justify-between gap-2 px-1 pb-1 pt-3">
                <span>
                  <span className="block text-sm font-semibold">
                    {theme.label}
                  </span>
                  <span className="mt-0.5 block text-xs text-neutral-500">
                    {theme.description}
                  </span>
                </span>
                {(active || saving === theme.id) && (
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-neutral-950 text-white">
                    {saving === theme.id ? (
                      <Loader2
                        size={14}
                        aria-label="Saving"
                        className="animate-spin"
                      />
                    ) : (
                      <Check size={14} aria-label="Current theme" />
                    )}
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
