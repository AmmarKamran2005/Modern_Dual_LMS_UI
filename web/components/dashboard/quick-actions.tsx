"use client";

import { useRouter } from "next/navigation";
import {
  UserPlus,
  Wallet,
  CalendarCheck,
  Megaphone,
  FileText,
  GraduationCap,
} from "lucide-react";

import { useApp } from "@/components/providers/app-provider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const actions = [
  { label: "New Admission", icon: UserPlus, href: "/students?new=1", style: "text-primary bg-primary/10" },
  { label: "Collect Fee", icon: Wallet, href: "/fees?collect=1", style: "text-success bg-success/10" },
  { label: "Mark Attendance", icon: CalendarCheck, href: "/attendance", style: "text-info bg-info/10" },
  { label: "Create Batch", icon: GraduationCap, href: "/batches?new=1", style: "text-violet-500 bg-violet-500/10" },
  { label: "New Test", icon: FileText, href: "/tests?new=1", style: "text-warning bg-warning/15" },
  { label: "Broadcast", icon: Megaphone, href: "/communication?compose=1", style: "text-destructive bg-destructive/10" },
];

export function QuickActions() {
  const router = useRouter();
  const { mode } = useApp();
  const base = mode === "coaching" ? "/coaching" : "/school";

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-2.5">
          {actions.map((a) => {
            const Icon = a.icon;
            const href =
              a.href.startsWith("/communication") || a.href.startsWith("/ai")
                ? a.href
                : `${base}${a.href}`;
            return (
              <button
                key={a.label}
                onClick={() => router.push(href)}
                className="flex flex-col items-center gap-2 rounded-xl border border-border/60 p-3 text-center transition-all hover:border-primary/40 hover:bg-accent/40 hover:shadow-sm"
              >
                <span
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-lg",
                    a.style
                  )}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-xs font-medium leading-tight">
                  {a.label}
                </span>
              </button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
