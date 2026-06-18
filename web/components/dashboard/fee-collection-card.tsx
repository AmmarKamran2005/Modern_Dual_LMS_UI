"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatPKR } from "@/lib/utils";
import { feeCollection } from "@/lib/mock-data";

export function FeeCollectionCard() {
  const { expected, invoiced, collected, outstanding } = feeCollection;
  const pct = Math.round((collected / expected) * 100);
  const circumference = 2 * Math.PI * 52;
  const offset = circumference - (pct / 100) * circumference;

  const rows = [
    { label: "Expected", value: expected, color: "bg-muted-foreground/40" },
    { label: "Invoiced", value: invoiced, color: "bg-info" },
    { label: "Collected", value: collected, color: "bg-success" },
    { label: "Outstanding", value: outstanding, color: "bg-destructive" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Fee Collection</CardTitle>
        <CardDescription>This month — collection vs goal</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-6">
          <div className="relative h-32 w-32 shrink-0">
            <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="hsl(var(--muted))"
                strokeWidth="12"
              />
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="hsl(var(--success))"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                className="transition-all duration-700"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-semibold tabular-nums">{pct}%</span>
              <span className="text-[11px] text-muted-foreground">collected</span>
            </div>
          </div>
          <div className="flex-1 space-y-2.5">
            {rows.map((r) => (
              <div key={r.label} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <span className={`h-2 w-2 rounded-full ${r.color}`} />
                    {r.label}
                  </span>
                  <span className="font-medium tabular-nums">
                    {formatPKR(r.value, { compact: true })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
