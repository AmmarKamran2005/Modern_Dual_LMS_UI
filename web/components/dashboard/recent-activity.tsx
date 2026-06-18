"use client";

import {
  Wallet,
  UserPlus,
  FileText,
  Target,
  MessageSquareWarning,
  CalendarX,
  Megaphone,
  type LucideIcon,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn, formatPKR } from "@/lib/utils";
import { activities } from "@/lib/mock-data";
import type { ActivityItem } from "@/lib/types";

const config: Record<
  ActivityItem["type"],
  { icon: LucideIcon; style: string }
> = {
  payment: { icon: Wallet, style: "bg-success/10 text-success" },
  admission: { icon: UserPlus, style: "bg-primary/10 text-primary" },
  exam: { icon: FileText, style: "bg-info/10 text-info" },
  lead: { icon: Target, style: "bg-violet-500/10 text-violet-500" },
  complaint: { icon: MessageSquareWarning, style: "bg-warning/15 text-warning" },
  attendance: { icon: CalendarX, style: "bg-destructive/10 text-destructive" },
  announcement: { icon: Megaphone, style: "bg-muted text-muted-foreground" },
};

export function RecentActivity() {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <div>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Live across all locations</CardDescription>
        </div>
        <button className="text-xs font-medium text-primary hover:underline">
          View all
        </button>
      </CardHeader>
      <CardContent>
        <div className="relative space-y-1">
          {activities.map((a, i) => {
            const c = config[a.type];
            const Icon = c.icon;
            return (
              <div key={a.id} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                      c.style
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  {i < activities.length - 1 && (
                    <span className="my-1 w-px flex-1 bg-border" />
                  )}
                </div>
                <div className="flex-1 pb-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium">{a.title}</p>
                    {a.amount && (
                      <span className="text-sm font-semibold tabular-nums text-success">
                        +{formatPKR(a.amount)}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {a.description}
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground/70">
                    {a.actor} · {a.time}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
