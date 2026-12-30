"use client";

import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function Field({
  id,
  label,
  hint,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function FormCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="rounded-2xl shadow-none">
      <CardHeader className="p-5 pb-4">
        <CardTitle className="font-display text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5 p-5 pt-0">{children}</CardContent>
    </Card>
  );
}

export function CategoryField({
  value,
  categories,
  onChange,
}: {
  value: string;
  categories: string[];
  onChange: (value: string) => void;
}) {
  return (
    <Field
      id="category"
      label="Category"
      hint="Pick one or type a new name. Leave empty for none."
    >
      <Input
        id="category"
        list="categories"
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <datalist id="categories">
        {categories.map((name) => (
          <option key={name} value={name} />
        ))}
      </datalist>
    </Field>
  );
}

// Shows an address the person is still typing, so it must not go through next/image,
// which throws on an unfinished one.
export function ImagePreview({ src }: { src: string }) {
  if (!/^(https:\/\/|\/(?!\/))/.test(src)) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={src}
      src={src}
      alt=""
      onError={(e) => (e.currentTarget.hidden = true)}
      className="aspect-video w-full rounded-lg border bg-muted object-cover"
    />
  );
}

// Asks before a reload or a closed tab throws away what was typed.
export function useUnsavedWarning(dirty: boolean) {
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
}
