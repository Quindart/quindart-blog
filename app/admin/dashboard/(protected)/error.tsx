"use client";

import { Button } from "@/components/ui/button";

export default function AdminError({ reset }: { reset: () => void }) {
  return (
    <div className="grid place-items-center gap-3 py-24 text-center">
      <h1 className="font-display text-2xl font-semibold tracking-tight">
        This page could not load
      </h1>
      <p className="max-w-sm text-sm text-muted-foreground">
        The database may be unreachable. Nothing you saved is lost.
      </p>
      <Button onClick={reset} className="mt-3">
        Try again
      </Button>
    </div>
  );
}
