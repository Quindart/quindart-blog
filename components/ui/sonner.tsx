"use client";

import { Toaster as Sonner } from "sonner";

// Colors come from the site theme's CSS variables, so there is no light/dark switch here.
export function Toaster(props: React.ComponentProps<typeof Sonner>) {
  return (
    <Sonner
      toastOptions={{
        classNames: {
          toast:
            "group !rounded-xl !border-border !bg-popover !font-sans !text-popover-foreground !shadow-lg",
          description: "!text-muted-foreground",
        },
      }}
      {...props}
    />
  );
}
