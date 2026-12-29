import { getSiteTheme } from "@/lib/services/theme.service";
import ThemePicker from "@/components/admin/ThemePicker";

export default async function ThemeAdminPage() {
  const current = await getSiteTheme();
  return (
    <div>
      <h1 className="mb-2 text-2xl font-semibold">Theme</h1>
      <p className="mb-6 text-sm text-neutral-500">
        The theme you pick applies to every page, for every visitor.
      </p>
      <ThemePicker current={current} />
    </div>
  );
}
