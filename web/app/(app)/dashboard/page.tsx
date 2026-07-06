import { DashboardToolbar } from "@/components/dashboard/dashboard-toolbar";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { FeesTrend } from "@/components/dashboard/fees-trend";
import { AdmissionsSnapshot } from "@/components/dashboard/admissions-snapshot";
import { TodayCard } from "@/components/dashboard/today-card";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { kpis } from "@/lib/mock-data";

export default function DashboardPage() {
  // Keep it light: only the four numbers an admin checks daily.
  const main = kpis.filter((k) =>
    ["students", "collection", "admissions", "attendance"].includes(k.id)
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <DashboardToolbar />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {main.map((kpi) => (
          <KpiCard key={kpi.id} kpi={kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <FeesTrend />
        <AdmissionsSnapshot />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <TodayCard />
        <QuickActions />
        <RecentActivity />
      </div>
    </div>
  );
}
