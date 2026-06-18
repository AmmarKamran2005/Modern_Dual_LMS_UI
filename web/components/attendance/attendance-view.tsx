"use client";

import * as React from "react";
import {
  CalendarCheck,
  Check,
  X,
  Clock,
  CalendarOff,
  Send,
  Save,
  Users,
  CheckCheck,
} from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn, getInitials } from "@/lib/utils";
import { getStudents } from "@/lib/mock-students";
import type { Mode } from "@/lib/types";

type Status = "present" | "absent" | "late" | "leave";

const statusConfig: Record<
  Status,
  { label: string; icon: typeof Check; active: string; idle: string }
> = {
  present: {
    label: "Present",
    icon: Check,
    active: "bg-success text-white border-success",
    idle: "text-success hover:bg-success/10 border-border",
  },
  absent: {
    label: "Absent",
    icon: X,
    active: "bg-destructive text-white border-destructive",
    idle: "text-destructive hover:bg-destructive/10 border-border",
  },
  late: {
    label: "Late",
    icon: Clock,
    active: "bg-warning text-warning-foreground border-warning",
    idle: "text-warning hover:bg-warning/10 border-border",
  },
  leave: {
    label: "Leave",
    icon: CalendarOff,
    active: "bg-info text-white border-info",
    idle: "text-info hover:bg-info/10 border-border",
  },
};

export function AttendanceView({ mode }: { mode: Mode }) {
  const allStudents = React.useMemo(() => getStudents(mode), [mode]);
  const groups = React.useMemo(
    () => Array.from(new Set(allStudents.map((s) => s.group))),
    [allStudents]
  );
  const [group, setGroup] = React.useState(groups[0]);
  const [date, setDate] = React.useState("2026-06-18");
  const [saved, setSaved] = React.useState(false);

  const roster = React.useMemo(
    () => allStudents.filter((s) => s.group === group && s.status === "active"),
    [allStudents, group]
  );

  const [marks, setMarks] = React.useState<Record<string, Status>>({});

  React.useEffect(() => {
    // default everyone present when group changes
    const init: Record<string, Status> = {};
    roster.forEach((s) => (init[s.id] = "present"));
    setMarks(init);
    setSaved(false);
  }, [group]); // eslint-disable-line react-hooks/exhaustive-deps

  const setMark = (id: string, status: Status) => {
    setMarks((prev) => ({ ...prev, [id]: status }));
    setSaved(false);
  };
  const markAll = (status: Status) => {
    const next: Record<string, Status> = {};
    roster.forEach((s) => (next[s.id] = status));
    setMarks(next);
    setSaved(false);
  };

  const counts = React.useMemo(() => {
    const c = { present: 0, absent: 0, late: 0, leave: 0 };
    roster.forEach((s) => {
      const m = marks[s.id] ?? "present";
      c[m]++;
    });
    return c;
  }, [roster, marks]);

  const groupLabel = mode === "coaching" ? "Batch" : "Class & Section";

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Attendance"
        description="Mark daily attendance. Absent alerts are sent to parents on WhatsApp automatically."
      />

      {/* Controls */}
      <Card>
        <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-end">
          <div className="flex-1 space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">
              {groupLabel}
            </label>
            <select
              value={group}
              onChange={(e) => setGroup(e.target.value)}
              className="flex h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {groups.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">Date</label>
            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full sm:w-44"
            />
          </div>
          <Button variant="outline" className="gap-2" onClick={() => markAll("present")}>
            <CheckCheck className="h-4 w-4" /> Mark all present
          </Button>
        </CardContent>
      </Card>

      {/* Summary */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {[
          { label: "Total", value: roster.length, icon: Users, tone: "text-foreground", bg: "bg-muted" },
          { label: "Present", value: counts.present, icon: Check, tone: "text-success", bg: "bg-success/10" },
          { label: "Absent", value: counts.absent, icon: X, tone: "text-destructive", bg: "bg-destructive/10" },
          { label: "Late", value: counts.late, icon: Clock, tone: "text-warning", bg: "bg-warning/15" },
          { label: "Leave", value: counts.leave, icon: CalendarOff, tone: "text-info", bg: "bg-info/10" },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} className="flex items-center gap-3 p-3">
              <span className={cn("flex h-9 w-9 items-center justify-center rounded-lg", s.bg, s.tone)}>
                <Icon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-lg font-semibold tabular-nums leading-none">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Roll call */}
      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle className="text-base">
            Roll call — {group}
          </CardTitle>
          {saved && (
            <Badge variant="success" className="gap-1">
              <Check className="h-3 w-3" /> Saved · {counts.absent} alerts sent
            </Badge>
          )}
        </CardHeader>
        <CardContent className="space-y-1.5">
          {roster.map((s) => {
            const current = marks[s.id] ?? "present";
            return (
              <div
                key={s.id}
                className="flex items-center gap-3 rounded-lg border px-3 py-2"
              >
                <Avatar className="h-9 w-9">
                  <AvatarFallback>{getInitials(s.name)}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{s.name}</p>
                  <p className="text-xs text-muted-foreground">{s.rollNo}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  {(Object.keys(statusConfig) as Status[]).map((st) => {
                    const cfg = statusConfig[st];
                    const Icon = cfg.icon;
                    const isActive = current === st;
                    return (
                      <button
                        key={st}
                        onClick={() => setMark(s.id, st)}
                        title={cfg.label}
                        className={cn(
                          "flex h-8 items-center gap-1 rounded-md border px-2 text-xs font-medium transition-colors",
                          isActive ? cfg.active : cfg.idle
                        )}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">{cfg.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Action bar */}
      <div className="sticky bottom-4 flex items-center justify-between rounded-xl border bg-background/90 p-3 shadow-lg backdrop-blur">
        <span className="text-sm text-muted-foreground">
          {counts.absent + counts.late} alerts will be sent to parents
        </span>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Send className="h-4 w-4" /> Preview alerts
          </Button>
          <Button className="gap-2" onClick={() => setSaved(true)}>
            <Save className="h-4 w-4" /> Save attendance
          </Button>
        </div>
      </div>
    </div>
  );
}
