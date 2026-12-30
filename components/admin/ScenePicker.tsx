"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import FormError from "@/components/admin/FormError";
import { Label } from "@/components/ui/label";
import Backdrop from "@/components/ui/scene/Backdrop";
import Particles from "@/components/ui/scene/Particles";
import { Switch } from "@/components/ui/switch";
import { send } from "@/lib/admin-fetch";
import { SCENES, type SceneSetting } from "@/lib/scene";
import { cn } from "@/lib/utils";

export default function ScenePicker({
  setting,
  status,
}: {
  setting: SceneSetting;
  /** What the site shows today and what comes next, when holidays are on. */
  status: string;
}) {
  const router = useRouter();
  const [saving, setSaving] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function save(next: SceneSetting, name: string) {
    setSaving(name);
    setError("");
    try {
      await send("PUT", "/api/settings/scene", next);
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
    }
    setSaving(null);
  }

  return (
    <div className="space-y-4">
      <FormError message={error} />
      <div className="flex items-center justify-between gap-6 rounded-2xl border bg-card p-5">
        <div>
          <Label htmlFor="auto-scene" className="text-base font-semibold">
            Change for holidays
          </Label>
          <p
            id="auto-scene-hint"
            className="mt-1 text-sm text-muted-foreground"
          >
            {setting.auto
              ? status
              : "Christmas, Tết and Mid-Autumn appear on their days. The rest of the year shows your pick."}
          </p>
        </div>
        <Switch
          id="auto-scene"
          aria-describedby="auto-scene-hint"
          checked={setting.auto}
          disabled={saving !== null}
          onCheckedChange={(auto) => save({ ...setting, auto }, "auto")}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {SCENES.map(({ id, label, description }) => {
          const active = id === setting.scene;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              disabled={saving !== null}
              onClick={() => save({ ...setting, scene: id }, id)}
              className={cn(
                "flex flex-col rounded-2xl border bg-card p-3 text-left transition duration-300 ease-out-expo disabled:opacity-60",
                active
                  ? "border-foreground ring-1 ring-foreground"
                  : "hover:-translate-y-0.5 hover:border-foreground/40",
              )}
            >
              <span
                aria-hidden="true"
                className="scene-preview surface-dark relative isolate block h-36 w-full overflow-hidden rounded-lg bg-neutral-950"
              >
                <Backdrop scene={id} tone="light" className="-z-10" />
                <Particles scene={id} count={9} />
              </span>
              <span className="flex w-full items-start justify-between gap-2 px-1 pb-1 pt-3">
                <span>
                  <span className="block text-sm font-semibold">{label}</span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    {description}
                  </span>
                </span>
                {(active || saving === id) && (
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                    {saving === id ? (
                      <Loader2
                        size={14}
                        aria-label="Saving"
                        className="animate-spin"
                      />
                    ) : (
                      <Check size={14} aria-label="Current background" />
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
