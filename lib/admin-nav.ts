import {
  FileText,
  FolderKanban,
  LayoutDashboard,
  Palette,
  Users,
} from "lucide-react";

const ROOT = "/admin/dashboard";

export const ADMIN_NAV = [
  { label: "Dashboard", href: ROOT, icon: LayoutDashboard },
  { label: "Posts", href: `${ROOT}/posts`, icon: FileText },
  { label: "Projects", href: `${ROOT}/projects`, icon: FolderKanban },
  { label: "Users", href: `${ROOT}/users`, icon: Users },
  { label: "Theme", href: `${ROOT}/theme`, icon: Palette },
];

export const isActive = (href: string, pathname: string) =>
  href === ROOT ? pathname === ROOT : pathname.startsWith(href);
