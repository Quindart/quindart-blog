import type { Metadata } from "next";
import PageHeader from "@/components/admin/PageHeader";
import ScenePicker from "@/components/admin/ScenePicker";
import ThemePicker from "@/components/admin/ThemePicker";
import { requireAdminPage } from "@/lib/auth";
import { formatDate } from "@/lib/format";
import { holidayOn, nextHoliday } from "@/lib/scene";
import { getSiteScene, getSiteTheme } from "@/lib/services/theme.service";

export const metadata: Metadata = { title: "Theme" };

const sectionTitle = "font-display text-xl font-semibold tracking-tight";

export default async function ThemeAdminPage() {
  await requireAdminPage();
  const [theme, scene] = await Promise.all([getSiteTheme(), getSiteScene()]);
  const today = new Date();
  const now = holidayOn(today);
  const next = nextHoliday(today);

  return (
    <>
      <PageHeader
        title="Theme"
        description="What you pick here applies to every page, for every visitor."
      />
      <section aria-labelledby="colors-title">
        <h2 id="colors-title" className={`${sectionTitle} mb-4`}>
          Colors
        </h2>
        <ThemePicker current={theme} />
      </section>
      <section aria-labelledby="background-title" className="mt-12">
        <h2 id="background-title" className={`${sectionTitle} mb-4`}>
          Background
        </h2>
        <ScenePicker
          setting={scene}
          status={`Showing ${now ? `${now.label} now` : "your pick now"}. Next: ${next.label}, from ${formatDate(next.from)}.`}
        />
      </section>
    </>
  );
}
