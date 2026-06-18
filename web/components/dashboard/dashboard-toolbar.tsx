"use client";

import * as React from "react";
import { Calendar, Download, Sparkles } from "lucide-react";

import { useApp } from "@/components/providers/app-provider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { mockUser } from "@/lib/mock-data";

const ranges = ["Today", "This Week", "This Month", "This Quarter", "This Year"];

export function DashboardToolbar() {
  const { mode } = useApp();
  const [range, setRange] = React.useState("This Month");

  const hour = 9; // deterministic greeting (avoids hydration mismatch)
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-semibold tracking-tight">
            {greeting}, {mockUser.name.split(" ")[0]}
          </h1>
          <Badge variant="default" className="gap-1">
            <Sparkles className="h-3 w-3" /> 3 new insights
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground">
          Here's your{" "}
          <span className="font-medium text-foreground">
            {mode === "coaching" ? "Coaching" : "School"}
          </span>{" "}
          network overview · {mockUser.organization}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2">
              <Calendar className="h-4 w-4" />
              {range}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {ranges.map((r) => (
              <DropdownMenuItem key={r} onClick={() => setRange(r)}>
                {r}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <Button size="sm" className="gap-2">
          <Download className="h-4 w-4" />
          <span className="hidden sm:inline">Export</span>
        </Button>
      </div>
    </div>
  );
}
