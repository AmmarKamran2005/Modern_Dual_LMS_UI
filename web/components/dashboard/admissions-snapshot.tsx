"use client";

import Link from "next/link";
import { ArrowRight, UserPlus } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { applications } from "@/lib/mock-admissions";

export function AdmissionsSnapshot() {
  const stages = [
    { label: "New applications", count: applications.filter((a) => ["submitted", "review"].includes(a.status)).length, color: "bg-info" },
    { label: "Entry test", count: applications.filter((a) => ["test-approved", "admit-issued"].includes(a.status)).length, color: "bg-primary" },
    { label: "Awaiting result", count: applications.filter((a) => a.status === "test-taken").length, color: "bg-warning" },
    { label: "Fee pending", count: applications.filter((a) => ["selected", "voucher-issued"].includes(a.status)).length, color: "bg-violet-500" },
    { label: "Enrolled", count: applications.filter((a) => a.status === "enrolled").length, color: "bg-success" },
  ];
  const max = Math.max(...stages.map((s) => s.count), 1);

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <div>
          <CardTitle>Admissions Pipeline</CardTitle>
          <CardDescription>Session 2026–27 intake</CardDescription>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <UserPlus className="h-4 w-4" />
        </span>
      </CardHeader>
      <CardContent className="space-y-3">
        {stages.map((s) => (
          <div key={s.label} className="space-y-1">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{s.label}</span>
              <span className="font-semibold tabular-nums">{s.count}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div
                className={`h-full rounded-full ${s.color}`}
                style={{ width: `${(s.count / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
        <Link
          href="/admissions"
          className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          Review applications <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </CardContent>
    </Card>
  );
}
