"use client";

import * as React from "react";
import {
  CalendarRange,
  UserX,
  Check,
  ShieldCheck,
  Sparkles,
  Send,
} from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn, getInitials } from "@/lib/utils";
import {
  DAYS,
  PERIODS,
  SECTIONS,
  TODAY,
  absentToday,
  affectedSlotsToday,
  subjectColor,
  suggestSubstitutes,
  teacherById,
  timetable,
  type Slot,
} from "@/lib/mock-timetable";

export function TimetableView() {
  const [section, setSection] = React.useState<string>(SECTIONS[1]);
  // slot key -> substitute teacher id
  const [assigned, setAssigned] = React.useState<Record<string, string>>({});

  const grid = timetable.filter((s) => s.section === section);
  const affected = affectedSlotsToday();
  const pending = affected.filter((s) => !assigned[slotKey(s)]).length;

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Timetable"
        description="Weekly schedule, clash-free allocation, and substitute management."
      />

      <Tabs defaultValue="timetable">
        <TabsList>
          <TabsTrigger value="timetable" className="gap-1.5">
            <CalendarRange className="h-3.5 w-3.5" /> Timetable
          </TabsTrigger>
          <TabsTrigger value="substitutions" className="gap-1.5">
            <UserX className="h-3.5 w-3.5" /> Substitutions
            {pending > 0 && (
              <span className="ml-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold text-white">
                {pending}
              </span>
            )}
          </TabsTrigger>
        </TabsList>

        {/* ---------- Weekly grid ---------- */}
        <TabsContent value="timetable" className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {SECTIONS.map((s) => (
              <button
                key={s}
                onClick={() => setSection(s)}
                className={cn(
                  "rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors",
                  section === s
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-input text-muted-foreground hover:border-primary/40"
                )}
              >
                {s}
              </button>
            ))}
            <Badge variant="success" className="ml-auto gap-1">
              <ShieldCheck className="h-3 w-3" /> No clashes detected
            </Badge>
          </div>

          <Card>
            <CardContent className="overflow-x-auto p-4">
              <table className="w-full min-w-[760px] border-separate border-spacing-1.5">
                <thead>
                  <tr>
                    <th className="w-24 rounded-lg bg-muted px-2 py-2 text-left text-xs font-medium text-muted-foreground">
                      Period
                    </th>
                    {DAYS.map((d) => (
                      <th
                        key={d}
                        className={cn(
                          "rounded-lg px-2 py-2 text-xs font-medium",
                          d === TODAY
                            ? "bg-primary/10 text-primary"
                            : "bg-muted text-muted-foreground"
                        )}
                      >
                        {d}
                        {d === TODAY && <span className="ml-1 text-[9px]">(Today)</span>}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {PERIODS.map((p) => (
                    <tr key={p.no}>
                      <td className="rounded-lg bg-muted/50 px-2 py-1.5 text-center">
                        <p className="text-xs font-semibold">P{p.no}</p>
                        <p className="text-[10px] text-muted-foreground">{p.time}</p>
                      </td>
                      {DAYS.map((d) => {
                        const slot = grid.find((s) => s.day === d && s.period === p.no)!;
                        const teacher = teacherById(slot.teacherId);
                        const isAbsent = d === TODAY && absentToday.includes(slot.teacherId);
                        const sub = assigned[slotKey(slot)];
                        return (
                          <td key={d} className="align-top">
                            <div
                              className={cn(
                                "rounded-lg border px-2 py-1.5 text-center transition-colors",
                                isAbsent && !sub
                                  ? "border-destructive/40 bg-destructive/5"
                                  : subjectColor(slot.subject)
                              )}
                            >
                              <p className="text-xs font-semibold leading-tight">{slot.subject}</p>
                              <p className={cn("mt-0.5 truncate text-[10px]", isAbsent && !sub ? "text-destructive" : "opacity-70")}>
                                {sub
                                  ? `↺ ${teacherById(sub).name.split(" ").slice(-2).join(" ")}`
                                  : isAbsent
                                    ? `${teacher.name.split(" ").slice(-1)} — absent`
                                    : teacher.name.split(" ").slice(-2).join(" ")}
                              </p>
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------- Substitutions ---------- */}
        <TabsContent value="substitutions" className="space-y-4">
          <Card>
            <CardContent className="flex items-center gap-3 p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
                <UserX className="h-5 w-5" />
              </span>
              <div className="flex-1">
                <p className="text-sm font-medium">
                  {absentToday.length} teachers absent today ({TODAY}) —{" "}
                  {absentToday.map((id) => teacherById(id).name).join(", ")}
                </p>
                <p className="text-xs text-muted-foreground">
                  {affected.length} periods affected · {pending} still need a substitute
                </p>
              </div>
              {pending === 0 && (
                <Badge variant="success" className="gap-1">
                  <Check className="h-3 w-3" /> All covered
                </Badge>
              )}
            </CardContent>
          </Card>

          {affected.map((slot) => {
            const teacher = teacherById(slot.teacherId);
            const key = slotKey(slot);
            const chosen = assigned[key];
            const suggestions = suggestSubstitutes(slot);
            return (
              <Card key={key}>
                <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
                  <div>
                    <CardTitle className="text-sm">
                      Period {slot.period} · {slot.section} · {slot.subject}
                    </CardTitle>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Absent: {teacher.name} · Room {slot.room}
                    </p>
                  </div>
                  {chosen ? (
                    <Badge variant="success" className="gap-1">
                      <Check className="h-3 w-3" /> {teacherById(chosen).name}
                    </Badge>
                  ) : (
                    <Badge variant="danger">Needs substitute</Badge>
                  )}
                </CardHeader>
                {!chosen && (
                  <CardContent className="pt-0">
                    <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <Sparkles className="h-3.5 w-3.5 text-primary" /> Suggested substitutes
                      (free this period, ranked by subject match & load)
                    </p>
                    <div className="grid gap-2 sm:grid-cols-3">
                      {suggestions.map((s) => (
                        <div
                          key={s.teacher.id}
                          className="flex items-center gap-2.5 rounded-lg border p-2.5"
                        >
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="text-[10px]">
                              {getInitials(s.teacher.name)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-medium">{s.teacher.name}</p>
                            <p className="text-[10px] text-muted-foreground">
                              {s.sameSubject ? (
                                <span className="font-medium text-success">Same subject</span>
                              ) : (
                                s.teacher.subject
                              )}{" "}
                              · {s.loadToday} periods today
                            </p>
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-7 px-2 text-xs"
                            onClick={() =>
                              setAssigned((prev) => ({ ...prev, [key]: s.teacher.id }))
                            }
                          >
                            Assign
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                )}
              </Card>
            );
          })}

          {pending === 0 && affected.length > 0 && (
            <div className="flex justify-end">
              <Button className="gap-2">
                <Send className="h-4 w-4" /> Notify substitutes & classes (WhatsApp)
              </Button>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function slotKey(s: Slot) {
  return `${s.section}|${s.day}|${s.period}`;
}
