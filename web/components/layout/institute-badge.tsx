"use client";

import { GraduationCap, School } from "lucide-react";

import { useApp } from "@/components/providers/app-provider";
import { INSTITUTE } from "@/lib/institute";

export function InstituteBadge() {
  const { mode } = useApp();
  const Icon = mode === "coaching" ? GraduationCap : School;

  return (
    <div className="flex items-center gap-2.5 rounded-lg border bg-muted/40 px-3 py-2.5">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0 leading-tight">
        <p className="truncate text-[13px] font-medium text-foreground">
          {INSTITUTE.name}
        </p>
        <p className="text-[11px] text-muted-foreground">
          {mode === "coaching" ? "Coaching Academy" : "School & College"}
        </p>
      </div>
    </div>
  );
}
