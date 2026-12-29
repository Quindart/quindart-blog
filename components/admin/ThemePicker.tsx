"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { THEMES, type ThemeId } from "@/lib/theme";
import { cn } from "@/lib/utils";

export default function ThemePicker({ current }: { current: ThemeId }) {
  const router = useRouter();
  const [saving, setSaving] = useState<ThemeId | null>(null);
  const [error, setError] = useState("");

  async function apply(theme: ThemeId) {
    setSaving(theme);
    setError("");
    const res = await fetch("/api/settings/theme", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ theme }),
      credentials: "same-origin",
    });
    if (res.ok) {
      router.refresh();
    } else {
      const data = await res.json().catch(() => null);
      setError(data?.error || "Could not save the theme");
    }
    setSaving(null);
  }

  return (
    <div>
      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
                "rounded-xl border-2 bg-white p-4 text-left text-neutral-950 transition disabled:opacity-60",
                active ? "border-neutral-950" : "border-neutral-200 hover:border-neutral-400",
              )}
            >
              <div className="mb-3 flex gap-1.5">
                <span className="h-8 flex-1 rounded bg-neutral-950" />
                <span className="h-8 flex-1 rounded bg-neutral-500" />
                <span className="h-8 flex-1 rounded bg-neutral-200" />
                <span className="h-8 flex-1 rounded border border-neutral-200 bg-white" />
              </div>
              <div className="font-medium">{theme.label}</div>
              <div className="text-sm text-neutral-500">{theme.description}</div>
              <div className="mt-2 text-xs font-medium uppercase tracking-wide text-neutral-600">
                {saving === theme.id ? "Saving..." : active ? "Current theme" : "Apply"}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
