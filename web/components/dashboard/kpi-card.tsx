"use client";

import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import {
  Wallet,
  TrendingUp,
  Users,
  UserPlus,
  AlertTriangle,
  CalendarCheck,
  type LucideIcon,
} from "lucide-react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { Kpi } from "@/lib/types";

const icons: Record<string, LucideIcon> = {
  wallet: Wallet,
  "trending-up": TrendingUp,
  users: Users,
  "user-plus": UserPlus,
  "alert-triangle": AlertTriangle,
  "calendar-check": CalendarCheck,
};

const intentStyles: Record<
  Kpi["intent"],
  { icon: string; chart: string }
> = {
  primary: { icon: "bg-primary/10 text-primary", chart: "hsl(var(--primary))" },
  success: { icon: "bg-success/10 text-success", chart: "hsl(var(--success))" },
  warning: { icon: "bg-warning/15 text-warning", chart: "hsl(var(--warning))" },
  danger: {
    icon: "bg-destructive/10 text-destructive",
    chart: "hsl(var(--destructive))",
  },
  info: { icon: "bg-info/10 text-info", chart: "hsl(var(--info))" },
};

export function KpiCard({ kpi }: { kpi: Kpi }) {
  const Icon = icons[kpi.icon] ?? Wallet;
  const styles = intentStyles[kpi.intent];
  // For defaulters a negative delta is good; for everything else positive is good.
  const isGood = kpi.id === "defaulters" ? kpi.delta < 0 : kpi.delta >= 0;
  const DeltaIcon = kpi.delta >= 0 ? ArrowUpRight : ArrowDownRight;

  return (
    <Card className="group relative overflow-hidden p-5 transition-all hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="space-y-2.5">
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-lg",
                styles.icon
              )}
            >
              <Icon className="h-[18px] w-[18px]" />
            </span>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">{kpi.label}</p>
            <p className="text-2xl font-semibold tracking-tight tabular-nums text-foreground">
              {kpi.value}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <span
              className={cn(
                "inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-xs font-medium",
                isGood
                  ? "bg-success/10 text-success"
                  : "bg-destructive/10 text-destructive"
              )}
            >
              <DeltaIcon className="h-3 w-3" />
              {Math.abs(kpi.delta)}%
            </span>
            <span className="text-xs text-muted-foreground">vs last month</span>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 right-0 h-16 w-28 opacity-70 transition-opacity group-hover:opacity-100">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={kpi.trend}>
            <defs>
              <linearGradient id={`grad-${kpi.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={styles.chart} stopOpacity={0.3} />
                <stop offset="100%" stopColor={styles.chart} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="value"
              stroke={styles.chart}
              strokeWidth={2}
              fill={`url(#grad-${kpi.id})`}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

export function KpiGrid({ kpis }: { kpis: Kpi[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {kpis.map((kpi) => (
        <KpiCard key={kpi.id} kpi={kpi} />
      ))}
    </div>
  );
}
