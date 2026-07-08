"use client";

import * as React from "react";
import Link from "next/link";
import {
  CalendarCheck,
  BookOpen,
  FileText,
  LogOut,
  Check,
  Users,
  Clock,
  Wallet,
  CalendarOff,
  Loader2,
  ClipboardList,
  Pencil,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn, formatPKR, getInitials } from "@/lib/utils";
import { INSTITUTE } from "@/lib/institute";
import {
  PERIODS,
  TODAY,
  absentToday,
  teacherById,
  timetable,
} from "@/lib/mock-timetable";

const ME_ID = "t1"; // Dr. Naveed Akhtar — Physics

const toGrade = [
  { id: "g1", title: "Lab report: Ohm's law", section: "Grade 9 — A", submitted: 31, total: 38 },
  { id: "g2", title: "Numericals — Chapter 4", section: "Grade 10 — A", submitted: 35, total: 40 },
];

const marksPending = [
  { exam: "Mid-Term — Physics", section: "Grade 10 — A", due: "20 Jun", entered: 22, total: 40 },
];

export function TeacherPortal() {
  const me = teacherById(ME_ID);
  const [leaveSent, setLeaveSent] = React.useState(false);
  const [leaveLoading, setLeaveLoading] = React.useState(false);
  const [marked, setMarked] = React.useState<Record<string, boolean>>({});

  const mySlots = timetable.filter((s) => s.teacherId === ME_ID);
  const todaySlots = mySlots
    .filter((s) => s.day === TODAY)
    .sort((a, b) => a.period - b.period);
  const mySections = Array.from(new Set(mySlots.map((s) => s.section)));
  const weeklyLoad = mySlots.length;
  const colleaguesAbsent = absentToday.length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* identity header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Avatar className="h-14 w-14 text-lg">
            <AvatarFallback>{getInitials(me.name)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-xs text-muted-foreground">Teacher Portal</p>
            <h1 className="text-xl font-semibold leading-tight">{me.name}</h1>
            <p className="text-sm text-muted-foreground">
              {me.subject} · Employee T-201 · Session {INSTITUTE.session}
            </p>
          </div>
        </div>
        <Button variant="outline" size="sm" asChild className="gap-1.5 self-start sm:self-auto">
          <Link href="/portal/login">
            <LogOut className="h-4 w-4" /> Logout
          </Link>
        </Button>
      </div>

      {/* overview */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Classes Today", value: todaySlots.length.toString(), hint: TODAY, icon: Clock, tone: "text-primary bg-primary/10" },
          { label: "My Sections", value: mySections.length.toString(), hint: `${weeklyLoad} periods/week`, icon: Users, tone: "text-info bg-info/10" },
          { label: "To Grade", value: toGrade.length.toString(), hint: "homework sets", icon: BookOpen, tone: "text-warning bg-warning/15" },
          { label: "Leave Balance", value: "12", hint: "casual + sick", icon: CalendarOff, tone: "text-success bg-success/10" },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} className="p-4">
              <span className={cn("mb-3 flex h-9 w-9 items-center justify-center rounded-lg", s.tone)}>
                <Icon className="h-4 w-4" />
              </span>
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="text-lg font-semibold">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.hint}</p>
            </Card>
          );
        })}
      </div>

      {colleaguesAbsent > 0 && (
        <div className="rounded-lg border border-info/40 bg-info/5 px-4 py-2.5 text-sm">
          {colleaguesAbsent} colleagues are absent today — you may receive a
          substitution period. Check the notice board.
        </div>
      )}

      <Tabs defaultValue="day">
        <TabsList className="flex-wrap">
          <TabsTrigger value="day">My Day</TabsTrigger>
          <TabsTrigger value="classes">My Classes</TabsTrigger>
          <TabsTrigger value="homework">Homework</TabsTrigger>
          <TabsTrigger value="marks">Marks Entry</TabsTrigger>
          <TabsTrigger value="leave">Leave & Pay</TabsTrigger>
        </TabsList>

        {/* ---------- My Day ---------- */}
        <TabsContent value="day">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Today's schedule ({TODAY})</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {todaySlots.map((s) => {
                const p = PERIODS.find((x) => x.no === s.period)!;
                const key = `${s.section}-${s.period}`;
                const done = marked[key];
                return (
                  <div key={key} className="flex items-center gap-3 rounded-lg border p-3">
                    <span className="flex h-10 w-14 flex-col items-center justify-center rounded-lg bg-muted text-center">
                      <span className="text-xs font-semibold">P{s.period}</span>
                      <span className="text-[9px] text-muted-foreground">{p.time.split("–")[0]}</span>
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium">{s.section}</p>
                      <p className="text-xs text-muted-foreground">
                        {s.subject} · Room {s.room} · {p.time}
                      </p>
                    </div>
                    {done ? (
                      <Badge variant="success" className="gap-1">
                        <Check className="h-3 w-3" /> Attendance marked
                      </Badge>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline"
                        className="gap-1.5"
                        onClick={() => setMarked((prev) => ({ ...prev, [key]: true }))}
                      >
                        <CalendarCheck className="h-3.5 w-3.5" /> Mark attendance
                      </Button>
                    )}
                  </div>
                );
              })}
              {todaySlots.length === 0 && (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  No classes scheduled today.
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------- My Classes ---------- */}
        <TabsContent value="classes">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {mySections.map((sec) => {
              const periods = mySlots.filter((s) => s.section === sec).length;
              return (
                <Card key={sec} className="p-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Users className="h-5 w-5" />
                  </span>
                  <p className="mt-3 font-semibold">{sec}</p>
                  <p className="text-xs text-muted-foreground">
                    {me.subject} · {periods} periods/week
                  </p>
                  <div className="mt-3 flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1 gap-1">
                      <ClipboardList className="h-3.5 w-3.5" /> Students
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 gap-1">
                      <Pencil className="h-3.5 w-3.5" /> Diary
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* ---------- Homework ---------- */}
        <TabsContent value="homework">
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <CardTitle className="text-base">Submissions to grade</CardTitle>
              <Button size="sm" className="gap-1.5">
                <BookOpen className="h-3.5 w-3.5" /> Assign new homework
              </Button>
            </CardHeader>
            <CardContent className="space-y-2">
              {toGrade.map((h) => (
                <div key={h.id} className="flex items-center gap-3 rounded-lg border p-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-warning/15 text-warning">
                    <BookOpen className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{h.title}</p>
                    <p className="text-xs text-muted-foreground">{h.section}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold tabular-nums">
                      {h.submitted}/{h.total}
                    </p>
                    <p className="text-[11px] text-muted-foreground">submitted</p>
                  </div>
                  <Button size="sm" variant="outline">Grade</Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------- Marks ---------- */}
        <TabsContent value="marks">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Pending marks entry</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {marksPending.map((m) => (
                <div key={m.exam} className="flex items-center gap-3 rounded-lg border p-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-info/10 text-info">
                    <FileText className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{m.exam}</p>
                    <p className="text-xs text-muted-foreground">
                      {m.section} · deadline {m.due}
                    </p>
                  </div>
                  <div className="w-32">
                    <div className="mb-1 flex justify-between text-[11px] text-muted-foreground">
                      <span>{m.entered}/{m.total}</span>
                      <span>{Math.round((m.entered / m.total) * 100)}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-info"
                        style={{ width: `${(m.entered / m.total) * 100}%` }}
                      />
                    </div>
                  </div>
                  <Button size="sm">Enter marks</Button>
                </div>
              ))}
              <p className="pt-2 text-xs text-muted-foreground">
                Results are locked after the exam coordinator publishes them.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------- Leave & Pay ---------- */}
        <TabsContent value="leave" className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Apply for leave</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {leaveSent ? (
                <div className="flex items-center gap-3 rounded-lg border border-success/40 bg-success/5 p-4">
                  <Check className="h-5 w-5 text-success" />
                  <div>
                    <p className="text-sm font-medium">Leave request submitted</p>
                    <p className="text-xs text-muted-foreground">
                      Sent to the principal for approval — substitutes will be
                      auto-suggested for your periods.
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label>From</Label>
                      <Input type="date" />
                    </div>
                    <div className="space-y-2">
                      <Label>To</Label>
                      <Input type="date" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Reason</Label>
                    <Input placeholder="e.g. Medical" />
                  </div>
                  <Button
                    className="gap-2"
                    disabled={leaveLoading}
                    onClick={() => {
                      setLeaveLoading(true);
                      setTimeout(() => {
                        setLeaveLoading(false);
                        setLeaveSent(true);
                      }, 800);
                    }}
                  >
                    {leaveLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                    {leaveLoading ? "Submitting…" : "Submit request"}
                  </Button>
                </>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Latest payslip — June 2026</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "Basic", value: formatPKR(120000) },
                  { label: "Allowances", value: formatPKR(18000) },
                  { label: "Net Pay", value: formatPKR(131500), strong: true },
                ].map((r) => (
                  <div key={r.label} className="rounded-lg border p-3 text-center">
                    <p className="text-xs text-muted-foreground">{r.label}</p>
                    <p className={cn("text-sm tabular-nums", r.strong ? "font-bold text-success" : "font-semibold")}>
                      {r.value}
                    </p>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full gap-1.5">
                <Wallet className="h-4 w-4" /> Download payslip (PDF)
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
