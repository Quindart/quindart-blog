import type { Metadata } from "next";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Quindart Admin" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // The negative margin cancels the room <body> keeps for the public phone navigation.
    <div lang="en" className="-mb-24 sm:mb-0">
      {children}
      <Toaster position="top-center" />
    </div>
  );
}
