"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ArrowUpRight,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ADMIN_NAV, isActive } from "@/lib/admin-nav";
import { cn } from "@/lib/utils";

function NavLinks({
  collapsed = false,
  onNavigate,
}: {
  collapsed?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin" className="grid gap-1">
      {ADMIN_NAV.map(({ label, href, icon: Icon }) => {
        const active = isActive(href, pathname);
        const link = (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-label={label}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors",
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
            )}
          >
            <Icon size={18} aria-hidden="true" className="shrink-0" />
            {!collapsed && label}
          </Link>
        );
        if (!collapsed) return link;
        return (
          <Tooltip key={href}>
            <TooltipTrigger asChild>{link}</TooltipTrigger>
            <TooltipContent side="right">{label}</TooltipContent>
          </Tooltip>
        );
      })}
    </nav>
  );
}

function AccountMenu({ user }: { user: { name: string; email: string } }) {
  async function signOut() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/admin/login";
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Account"
          className="grid size-9 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-80"
        >
          {(user.name || user.email).charAt(0).toUpperCase()}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel className="font-normal">
          <span className="block truncate font-medium">{user.name}</span>
          <span className="block truncate text-xs text-muted-foreground">
            {user.email}
          </span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={signOut}>
          <LogOut aria-hidden="true" /> Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const Brand = ({ collapsed = false }: { collapsed?: boolean }) => (
  <span className="display px-3 text-xl font-semibold">
    {collapsed ? "Q." : "Quindart."}
  </span>
);

export default function AdminShell({
  user,
  defaultCollapsed,
  children,
}: {
  user: { name: string; email: string };
  defaultCollapsed: boolean;
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [menuOpen, setMenuOpen] = useState(false);

  function toggleSidebar() {
    // A cookie, not localStorage: the server then draws the right width at once.
    document.cookie = `admin_sidebar=${collapsed ? "open" : "collapsed"}; path=/admin; max-age=31536000; samesite=lax`;
    setCollapsed(!collapsed);
  }

  return (
    <TooltipProvider delayDuration={200}>
      <div className="flex min-h-screen bg-muted/50">
        <aside
          className={cn(
            "sticky top-0 hidden h-screen shrink-0 flex-col gap-6 border-r bg-background p-3 transition-[width] duration-300 ease-out-expo md:flex",
            collapsed ? "w-[4.25rem]" : "w-60",
          )}
        >
          <div className="flex h-10 items-center overflow-hidden">
            <Brand collapsed={collapsed} />
          </div>
          <NavLinks collapsed={collapsed} />
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="glass sticky top-0 z-40 flex h-16 items-center gap-2 border-b px-4 md:px-6">
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open menu"
                  className="md:hidden"
                >
                  <Menu aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72 space-y-6 p-4">
                <SheetTitle className="flex h-10 items-center">
                  <Brand />
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Admin pages
                </SheetDescription>
                <NavLinks onNavigate={() => setMenuOpen(false)} />
              </SheetContent>
            </Sheet>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleSidebar}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="hidden text-muted-foreground md:inline-flex"
            >
              {collapsed ? (
                <PanelLeftOpen aria-hidden="true" />
              ) : (
                <PanelLeftClose aria-hidden="true" />
              )}
            </Button>
            <div className="ml-auto flex items-center gap-3">
              <Button variant="ghost" size="sm" asChild>
                <a href="/" target="_blank">
                  View site <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
              <AccountMenu user={user} />
            </div>
          </header>
          <main className="mx-auto w-full max-w-6xl flex-1 p-4 pb-16 md:p-8">
            {children}
          </main>
        </div>
      </div>
    </TooltipProvider>
  );
}
