import { DashboardToolbar } from "@/components/dashboard/dashboard-toolbar";
import { KpiGrid } from "@/components/dashboard/kpi-card";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { BranchPerformance } from "@/components/dashboard/branch-performance";
import { StudentGrowthChart } from "@/components/dashboard/student-growth-chart";
import { FeeCollectionCard } from "@/components/dashboard/fee-collection-card";
import { DefaultersCard } from "@/components/dashboard/defaulters-card";
import { AiInsights } from "@/components/dashboard/ai-insights";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { kpis } from "@/lib/mock-data";

export default function DashboardPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <DashboardToolbar />

      {/* KPI strip */}
      <KpiGrid kpis={kpis} />

      {/* Primary analytics row */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <RevenueChart />
        <BranchPerformance />
      </div>

      {/* Secondary row: growth + fees + defaulters */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <StudentGrowthChart />
        <FeeCollectionCard />
        <DefaultersCard />
      </div>

      {/* AI + activity + quick actions */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <AiInsights />
        </div>
        <div className="lg:col-span-1">
          <RecentActivity />
        </div>
        <div className="lg:col-span-1">
          <QuickActions />
        </div>
      </div>
    </div>
  );
}
