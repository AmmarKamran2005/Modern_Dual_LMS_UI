"use client";

import * as React from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  Line,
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
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatPKR } from "@/lib/utils";
import { revenueData } from "@/lib/mock-data";

function ChartTooltip({ active, payload, label }: any) {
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
              {p.dataKey}
            </span>
            <span className="ml-auto font-medium tabular-nums text-foreground">
              {formatPKR(p.value, { compact: true })}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RevenueChart() {
  const [range, setRange] = React.useState("12m");
  const data =
    range === "6m" ? revenueData.slice(-6) : range === "3m" ? revenueData.slice(-3) : revenueData;

  const total = data.reduce((s, d) => s + d.coaching + d.school, 0);

  return (
    <Card className="col-span-full xl:col-span-2">
      <CardHeader className="flex-row items-start justify-between space-y-0">
        <div>
          <CardTitle>Revenue Trend</CardTitle>
          <CardDescription>
            Collected: {formatPKR(total, { compact: true })} · Coaching vs School
          </CardDescription>
        </div>
        <Tabs value={range} onValueChange={setRange}>
          <TabsList className="h-8">
            <TabsTrigger value="3m" className="text-xs">3M</TabsTrigger>
            <TabsTrigger value="6m" className="text-xs">6M</TabsTrigger>
            <TabsTrigger value="12m" className="text-xs">12M</TabsTrigger>
          </TabsList>
        </Tabs>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ left: -12, right: 8, top: 8 }}>
              <defs>
                <linearGradient id="coachingFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--chart-1))" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="hsl(var(--chart-1))" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="schoolFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--chart-2))" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="hsl(var(--chart-2))" stopOpacity={0} />
                </linearGradient>
              </defs>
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
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)}M`}
              />
              <Tooltip content={<ChartTooltip />} />
              <Legend
                iconType="circle"
                wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
              />
              <Area
                type="monotone"
                name="Coaching"
                dataKey="coaching"
                stackId="1"
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
                fill="url(#coachingFill)"
              />
              <Area
                type="monotone"
                name="School"
                dataKey="school"
                stackId="1"
                stroke="hsl(var(--chart-2))"
                strokeWidth={2}
                fill="url(#schoolFill)"
              />
              <Line
                type="monotone"
                name="Target"
                dataKey="target"
                stroke="hsl(var(--muted-foreground))"
                strokeWidth={1.5}
                strokeDasharray="5 4"
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
