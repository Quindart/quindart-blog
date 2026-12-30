import { CircleAlert } from "lucide-react";

export default function FormError({ message }: { message: string }) {
  if (!message) return null;
  return (
    <p
      role="alert"
      className="flex items-start gap-2 rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-sm text-destructive"
    >
      <CircleAlert size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
      {message}
    </p>
  );
}
