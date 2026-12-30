import type { Metadata } from "next";
import PageHeader from "@/components/admin/PageHeader";
import ThemePicker from "@/components/admin/ThemePicker";
import { requireAdminPage } from "@/lib/auth";
import { getSiteTheme } from "@/lib/services/theme.service";

export const metadata: Metadata = { title: "Theme" };

export default async function ThemeAdminPage() {
  await requireAdminPage();
  const current = await getSiteTheme();
  return (
    <>
      <PageHeader
        title="Theme"
        description="The theme you pick applies to every page, for every visitor."
      />
      <ThemePicker current={current} />
    </>
  );
}
