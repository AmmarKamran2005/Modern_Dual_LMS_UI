"use client";

import { Send } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPKR, getInitials } from "@/lib/utils";
import { defaulters } from "@/lib/mock-data";

function agingVariant(days: number) {
  if (days > 60) return "danger" as const;
  if (days > 30) return "warning" as const;
  return "info" as const;
}

export function DefaultersCard() {
  const total = defaulters.reduce((s, d) => s + d.amount, 0);

  return (
    <Card>
      <CardHeader className="flex-row items-start justify-between space-y-0">
        <div>
          <CardTitle>Top Defaulters</CardTitle>
          <CardDescription>
            {formatPKR(total, { compact: true })} overdue · {defaulters.length} students
          </CardDescription>
        </div>
        <Button variant="outline" size="sm" className="gap-1.5">
          <Send className="h-3.5 w-3.5" /> Remind all
        </Button>
      </CardHeader>
      <CardContent className="space-y-1">
        {defaulters.map((d) => (
          <div
            key={d.id}
            className="flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-muted/60"
          >
            <Avatar className="h-9 w-9">
              <AvatarFallback>{getInitials(d.name)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{d.name}</p>
              <p className="text-xs text-muted-foreground">{d.branch}</p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="text-sm font-semibold tabular-nums">
                {formatPKR(d.amount)}
              </span>
              <Badge variant={agingVariant(d.daysOverdue)} className="h-4 px-1.5 text-[10px]">
                {d.daysOverdue}d overdue
              </Badge>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
