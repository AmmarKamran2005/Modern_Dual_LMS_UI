"use client";

import {
  Sparkles,
  AlertTriangle,
  TrendingUp,
  Lightbulb,
  Info,
  ArrowRight,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { aiInsights } from "@/lib/mock-data";
import type { AiInsight } from "@/lib/types";

const config: Record<
  AiInsight["severity"],
  { icon: typeof Info; wrap: string; chip: string; label: string }
> = {
  critical: {
    icon: AlertTriangle,
    wrap: "bg-destructive/10 text-destructive",
    chip: "bg-destructive/10 text-destructive",
    label: "Critical",
  },
  warning: {
    icon: TrendingUp,
    wrap: "bg-warning/15 text-warning",
    chip: "bg-warning/15 text-warning",
    label: "Watch",
  },
  opportunity: {
    icon: Lightbulb,
    wrap: "bg-success/10 text-success",
    chip: "bg-success/10 text-success",
    label: "Opportunity",
  },
  info: {
    icon: Info,
    wrap: "bg-info/10 text-info",
    chip: "bg-info/10 text-info",
    label: "Forecast",
  },
};

export function AiInsights() {
  return (
    <Card className="overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-violet-500 to-info" />
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-violet-500 text-white">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <CardTitle className="text-base">AI Insights</CardTitle>
            <CardDescription>Powered by EduSphere Intelligence</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-2.5">
        {aiInsights.map((insight) => {
          const c = config[insight.severity];
          const Icon = c.icon;
          return (
            <div
              key={insight.id}
              className="group flex gap-3 rounded-lg border border-border/60 bg-card p-3 transition-colors hover:border-primary/30 hover:bg-accent/40"
            >
              <span
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                  c.wrap
                )}
              >
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium leading-snug">
                    {insight.title}
                  </p>
                  <span
                    className={cn(
                      "rounded px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide",
                      c.chip
                    )}
                  >
                    {c.label}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">{insight.detail}</p>
                <button className="inline-flex items-center gap-1 pt-0.5 text-xs font-medium text-primary opacity-80 transition-opacity hover:opacity-100">
                  {insight.action}
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
