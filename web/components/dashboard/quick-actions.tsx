"use client";

import { useRouter } from "next/navigation";
import {
  UserPlus,
  Wallet,
  CalendarCheck,
  CalendarRange,
  IdCard,
  Megaphone,
} from "lucide-react";

import { useApp } from "@/components/providers/app-provider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function QuickActions() {
  const router = useRouter();
  const { mode } = useApp();
  const base = mode === "coaching" ? "/coaching" : "/school";

  const actions = [
    { label: "Admissions", icon: UserPlus, href: "/admissions", style: "text-primary bg-primary/10" },
    { label: "Collect Fee", icon: Wallet, href: `${base}/fees`, style: "text-success bg-success/10" },
    { label: "Attendance", icon: CalendarCheck, href: `${base}/attendance`, style: "text-info bg-info/10" },
    { label: "Timetable", icon: CalendarRange, href: "/timetable", style: "text-violet-500 bg-violet-500/10" },
    { label: "ID Cards", icon: IdCard, href: "/cards", style: "text-warning bg-warning/15" },
    { label: "Announce", icon: Megaphone, href: "/communication", style: "text-destructive bg-destructive/10" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-2.5">
          {actions.map((a) => {
            const Icon = a.icon;
            return (
              <button
                key={a.label}
                onClick={() => router.push(a.href)}
                className="flex flex-col items-center gap-2 rounded-xl border border-border/60 p-3 text-center transition-all hover:border-primary/40 hover:bg-accent/40 hover:shadow-sm"
              >
                <span className={cn("flex h-10 w-10 items-center justify-center rounded-lg", a.style)}>
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-xs font-medium leading-tight">{a.label}</span>
              </button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
