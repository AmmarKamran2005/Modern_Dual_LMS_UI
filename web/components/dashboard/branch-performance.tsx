"use client";

import { ArrowDownRight, ArrowUpRight, ChevronRight } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn, formatPKR } from "@/lib/utils";
import { branches } from "@/lib/mock-data";

function scoreColor(score: number) {
  if (score >= 85) return "text-success bg-success/10";
  if (score >= 75) return "text-warning bg-warning/15";
  return "text-destructive bg-destructive/10";
}

function scoreBar(score: number) {
  if (score >= 85) return "bg-success";
  if (score >= 75) return "bg-warning";
  return "bg-destructive";
}

export function BranchPerformance() {
  const ranked = [...branches].sort((a, b) => b.score - a.score);

  return (
    <Card className="col-span-full xl:col-span-1">
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <div>
          <CardTitle>Branch Health Score</CardTitle>
          <CardDescription>Composite performance ranking</CardDescription>
        </div>
        <button className="flex items-center gap-0.5 text-xs font-medium text-primary hover:underline">
          View all <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </CardHeader>
      <CardContent className="space-y-1">
        {ranked.map((b) => (
          <button
            key={b.id}
            className="flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left transition-colors hover:bg-muted/60"
          >
            <span
              className={cn(
                "flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-lg text-sm font-semibold tabular-nums",
                scoreColor(b.score)
              )}
            >
              {b.score}
            </span>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center gap-2">
                <p className="truncate text-sm font-medium">{b.name}</p>
                <Badge
                  variant={b.type === "coaching" ? "default" : "info"}
                  className="h-4 px-1.5 text-[9px] uppercase"
                >
                  {b.type}
                </Badge>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className={cn("h-full rounded-full", scoreBar(b.score))}
                  style={{ width: `${b.score}%` }}
                />
              </div>
              <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                <span>{formatPKR(b.revenue, { compact: true })}</span>
                <span>·</span>
                <span>{b.students.toLocaleString()} students</span>
              </div>
            </div>
            <span
              className={cn(
                "flex shrink-0 items-center gap-0.5 text-xs font-medium",
                b.trend >= 0 ? "text-success" : "text-destructive"
              )}
            >
              {b.trend >= 0 ? (
                <ArrowUpRight className="h-3.5 w-3.5" />
              ) : (
                <ArrowDownRight className="h-3.5 w-3.5" />
              )}
              {Math.abs(b.trend)}%
            </span>
          </button>
        ))}
      </CardContent>
    </Card>
  );
}
