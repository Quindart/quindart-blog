import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import LoginForm from "@/components/admin/LoginForm";
import { currentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage() {
  if (await currentUser()) redirect("/admin/dashboard");

  return (
    <main className="grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
      <div className="surface-dark relative hidden overflow-hidden bg-neutral-950 text-white lg:flex lg:flex-col lg:p-12">
        <div className="grid-backdrop-dark pointer-events-none absolute inset-0 opacity-60" />
        <p
          aria-hidden="true"
          className="display pointer-events-none absolute -bottom-8 -left-4 select-none whitespace-nowrap text-[clamp(10rem,22vw,22rem)] font-semibold leading-none text-white/[0.05]"
        >
          Quindart.
        </p>
        <p className="display relative text-2xl font-semibold">Quindart.</p>
        <p
          lang="vi"
          className="display relative mb-auto mt-[24vh] text-[clamp(3rem,5vw,5rem)] font-semibold leading-[1.1]"
        >
          Từ dòng code
          <span className="accent-serif block text-neutral-400">
            đến dấu ấn.
          </span>
        </p>
      </div>

      <div className="flex flex-col bg-background p-6 sm:p-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 self-start text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft size={16} aria-hidden="true" /> Back to the site
        </Link>
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
          <h1 className="display text-4xl font-semibold">Sign in</h1>
          <p className="mb-8 mt-3 text-muted-foreground">
            Manage posts, projects and the look of the site.
          </p>
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
