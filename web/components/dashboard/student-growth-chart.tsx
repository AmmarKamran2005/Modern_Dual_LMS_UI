"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  ComposedChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatNumber } from "@/lib/utils";
import { growthData } from "@/lib/mock-data";

function GrowthTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border bg-popover px-3 py-2 shadow-lg">
      <p className="mb-1.5 text-xs font-medium text-muted-foreground">{label}</p>
      <div className="space-y-1">
        {payload.map((p: any) => (
          <div key={p.dataKey} className="flex items-center gap-2 text-xs">
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: p.color }}
            />
            <span className="capitalize text-muted-foreground">
              {p.name}
            </span>
            <span className="ml-auto font-medium tabular-nums text-foreground">
              {formatNumber(p.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function StudentGrowthChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Student Growth</CardTitle>
        <CardDescription>Active base, new vs churned enrollments</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[260px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={growthData} margin={{ left: -12, right: 8, top: 8 }}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="hsl(var(--border))"
              />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
              />
              <YAxis
                yAxisId="left"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
              />
              <Tooltip
                content={<GrowthTooltip />}
                cursor={{ fill: "hsl(var(--muted))", opacity: 0.4 }}
              />
              <Bar
                yAxisId="left"
                name="New"
                dataKey="new"
                radius={[4, 4, 0, 0]}
                fill="hsl(var(--chart-2))"
                barSize={14}
              />
              <Bar
                yAxisId="left"
                name="Churned"
                dataKey="churned"
                radius={[4, 4, 0, 0]}
                fill="hsl(var(--destructive))"
                barSize={14}
              />
              <Line
                yAxisId="left"
                name="Active"
                type="monotone"
                dataKey="active"
                stroke="hsl(var(--chart-1))"
                strokeWidth={2.5}
                dot={{ r: 3, strokeWidth: 0, fill: "hsl(var(--chart-1))" }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
