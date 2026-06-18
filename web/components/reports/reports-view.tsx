"use client";

import {
  BarChart3,
  Wallet,
  GraduationCap,
  CalendarCheck,
  Building2,
  Users,
  UserCog,
  Download,
  FileText,
  ArrowRight,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from "recharts";

import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { gradeDistribution } from "@/lib/mock-data";

const categories = [
  { name: "Executive Reports", desc: "Revenue, growth, branch scorecards", icon: BarChart3, count: 8, tone: "text-primary bg-primary/10" },
  { name: "Finance Reports", desc: "Collection, defaulters, P&L, payroll", icon: Wallet, count: 12, tone: "text-success bg-success/10" },
  { name: "Academic Reports", desc: "Results, merit, subject performance", icon: GraduationCap, count: 10, tone: "text-info bg-info/10" },
  { name: "Attendance Reports", desc: "Daily, monthly, below-threshold", icon: CalendarCheck, count: 6, tone: "text-warning bg-warning/15" },
  { name: "Branch Reports", desc: "Per-location comparison & health", icon: Building2, count: 7, tone: "text-violet-500 bg-violet-500/10" },
  { name: "Student Reports", desc: "360° profile, progress, statements", icon: Users, count: 9, tone: "text-primary bg-primary/10" },
  { name: "Teacher Reports", desc: "Workload, results, reliability", icon: UserCog, count: 5, tone: "text-destructive bg-destructive/10" },
  { name: "Admissions Reports", desc: "Lead funnel, conversion, sources", icon: FileText, count: 6, tone: "text-info bg-info/10" },
];

const barColors = [
  "hsl(var(--chart-2))", "hsl(var(--chart-1))", "hsl(var(--chart-4))",
  "hsl(var(--chart-3))", "hsl(var(--chart-5))", "hsl(var(--destructive))",
];

export function ReportsView() {
  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Reports & Analytics" description="Generate, schedule, and export reports across every module.">
        <Button variant="outline" className="gap-2"><Download className="h-4 w-4" /> Schedule report</Button>
      </PageHeader>

      <Card>
        <CardHeader><CardTitle className="text-base">Grade distribution — this term</CardTitle></CardHeader>
        <CardContent>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gradeDistribution} margin={{ left: -12 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="grade" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                <Tooltip cursor={{ fill: "hsl(var(--muted))", opacity: 0.4 }} contentStyle={{ borderRadius: 8, border: "1px solid hsl(var(--border))", fontSize: 12 }} />
                <Bar dataKey="count" name="Students" radius={[6, 6, 0, 0]} barSize={48}>
                  {gradeDistribution.map((_, i) => (
                    <Cell key={i} fill={barColors[i % barColors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((c) => {
          const Icon = c.icon;
          return (
            <Card key={c.name} className="group cursor-pointer p-5 transition-all hover:-translate-y-0.5 hover:shadow-md">
              <div className="flex items-start justify-between">
                <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${c.tone}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-xs text-muted-foreground">{c.count} reports</span>
              </div>
              <p className="mt-3 text-sm font-medium">{c.name}</p>
              <p className="text-xs text-muted-foreground">{c.desc}</p>
              <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                View <ArrowRight className="h-3 w-3" />
              </span>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
