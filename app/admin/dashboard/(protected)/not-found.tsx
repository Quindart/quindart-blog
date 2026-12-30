import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AdminNotFound() {
  return (
    <div className="grid place-items-center gap-3 py-24 text-center">
      <h1 className="font-display text-2xl font-semibold tracking-tight">
        Not found
      </h1>
      <p className="max-w-sm text-sm text-muted-foreground">
        It may have been deleted, or its slug has changed.
      </p>
      <Button asChild className="mt-3">
        <Link href="/admin/dashboard">Go to the dashboard</Link>
      </Button>
    </div>
  );
}
