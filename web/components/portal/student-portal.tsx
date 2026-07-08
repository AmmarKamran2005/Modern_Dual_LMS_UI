"use client";

import * as React from "react";
import Link from "next/link";
import {
  CalendarCheck,
  Wallet,
  BookOpen,
  FileText,
  Bell,
  Download,
  LogOut,
  Check,
  Upload,
  CalendarRange,
  IdCard,
  GraduationCap,
  Clock,
  User,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { IdCardPreview } from "@/components/cards/card-previews";
import { cn, formatPKR, getInitials } from "@/lib/utils";
import { INSTITUTE } from "@/lib/institute";
import {
  DAYS,
  PERIODS,
  TODAY,
  absentToday,
  subjectColor,
  teacherById,
  timetable,
} from "@/lib/mock-timetable";

const me = {
  name: "Hamza Bilal",
  rollNo: "FCM-26-101",
  section: "Grade 9 — A",
  guardian: "Bilal Ahmed",
  attendance: 94,
  attendedDays: 108,
  totalDays: 115,
  feeDue: 9000,
};

const initialHomework = [
  { id: "h1", subject: "Mathematics", title: "Exercise 5.2 — Quadratic equations", due: "Tomorrow", submitted: false },
  { id: "h2", subject: "Physics", title: "Lab report: Ohm's law", due: "Thu", submitted: false },
  { id: "h3", subject: "English", title: "Essay: My role model (300 words)", due: "Submitted", submitted: true },
];

const results = [
  { test: "Mid-Term — Mathematics", date: "18 May", score: 88, total: 100, grade: "A" },
  { test: "Physics Monthly Test", date: "02 Jun", score: 82, total: 100, grade: "A" },
  { test: "Chemistry Quiz", date: "09 Jun", score: 74, total: 100, grade: "B" },
  { test: "English MCQ Quiz", date: "12 Jun", score: 21, total: 25, grade: "A" },
];

const challans = [
  { no: "CH-2026-0612", month: "June 2026", amount: 9000, due: "10 Jun 2026", status: "unpaid" as const },
  { no: "CH-2026-0512", month: "May 2026", amount: 9000, due: "10 May 2026", status: "paid" as const },
  { no: "CH-2026-0412", month: "April 2026", amount: 9000, due: "10 Apr 2026", status: "paid" as const },
];

const dateSheet = [
  { subject: "Mathematics", date: "22 Jun 2026", time: "9:00 AM", room: "Hall A" },
  { subject: "Physics", date: "24 Jun 2026", time: "9:00 AM", room: "Hall A" },
  { subject: "Chemistry", date: "26 Jun 2026", time: "9:00 AM", room: "Hall B" },
  { subject: "English", date: "29 Jun 2026", time: "9:00 AM", room: "Hall A" },
];

const notices = [
  { title: "Mid-term date sheet announced", body: "Exams begin 22 Jun — roll number slips available in Documents.", time: "2h ago", intent: "info" as const },
  { title: "Summer break", body: "School closes 1 Jul, reopens 15 Aug.", time: "1d ago", intent: "warning" as const },
];

export function StudentPortal() {
  const [homework, setHomework] = React.useState(initialHomework);
  const [paid, setPaid] = React.useState(false);

  const mySlots = timetable
    .filter((s) => s.section === me.section)
    .sort((a, b) => a.period - b.period);
  const todaySlots = mySlots.filter((s) => s.day === TODAY);
  const pendingHw = homework.filter((h) => !h.submitted).length;
  const feeDue = paid ? 0 : me.feeDue;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* identity header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Avatar className="h-14 w-14 text-lg">
            <AvatarFallback>{getInitials(me.name)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-xs text-muted-foreground">Student Portal</p>
            <h1 className="text-xl font-semibold leading-tight">{me.name}</h1>
            <p className="text-sm text-muted-foreground">
              {me.rollNo} · {me.section} · Session {INSTITUTE.session}
            </p>
          </div>
        </div>
        <Button variant="outline" size="sm" asChild className="gap-1.5 self-start sm:self-auto">
          <Link href="/portal/login">
            <LogOut className="h-4 w-4" /> Logout
          </Link>
        </Button>
      </div>

      {/* overview cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Attendance", value: `${me.attendance}%`, hint: `${me.attendedDays}/${me.totalDays} days`, icon: CalendarCheck, tone: "text-success bg-success/10" },
          { label: "Pending Homework", value: pendingHw.toString(), hint: pendingHw ? "due this week" : "all done 🎉", icon: BookOpen, tone: "text-warning bg-warning/15" },
          { label: "Next Exam", value: "22 Jun", hint: "Mathematics · Hall A", icon: FileText, tone: "text-info bg-info/10" },
          { label: "Fee Due", value: feeDue ? formatPKR(feeDue) : "Cleared", hint: feeDue ? "due 10 Jun" : "June paid", icon: Wallet, tone: feeDue ? "text-destructive bg-destructive/10" : "text-success bg-success/10" },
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

      <Tabs defaultValue="home">
        <TabsList className="flex-wrap">
          <TabsTrigger value="home">Today</TabsTrigger>
          <TabsTrigger value="timetable">Timetable</TabsTrigger>
          <TabsTrigger value="homework">Homework</TabsTrigger>
          <TabsTrigger value="results">Results</TabsTrigger>
          <TabsTrigger value="fees">Fees</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>

        {/* ---------- Today ---------- */}
        <TabsContent value="home" className="grid gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-base">Today's classes ({TODAY})</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {todaySlots.map((s) => {
                const t = teacherById(s.teacherId);
                const p = PERIODS.find((x) => x.no === s.period)!;
                const absent = absentToday.includes(s.teacherId);
                return (
                  <div key={s.period} className="flex items-center gap-3 rounded-lg border p-3">
                    <span className="flex h-10 w-14 flex-col items-center justify-center rounded-lg bg-muted text-center">
                      <span className="text-xs font-semibold">P{s.period}</span>
                      <span className="text-[9px] text-muted-foreground">{p.time.split("–")[0]}</span>
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium">{s.subject}</p>
                      <p className="text-xs text-muted-foreground">
                        {t.name} · Room {s.room}
                      </p>
                    </div>
                    {absent ? (
                      <Badge variant="warning">Substitute arranged</Badge>
                    ) : (
                      <Badge variant="secondary" className="font-normal">
                        <Clock className="mr-1 h-3 w-3" /> {p.time}
                      </Badge>
                    )}
                  </div>
                );
              })}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex-row items-center gap-2 space-y-0">
              <Bell className="h-4 w-4 text-primary" />
              <CardTitle className="text-base">Notices</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {notices.map((n) => (
                <div key={n.title} className="rounded-lg border p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium leading-snug">{n.title}</p>
                    <Badge variant={n.intent}>{n.time}</Badge>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{n.body}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------- Timetable ---------- */}
        <TabsContent value="timetable">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Weekly timetable — {me.section}</CardTitle>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-separate border-spacing-1.5">
                <thead>
                  <tr>
                    <th className="w-20 rounded-lg bg-muted px-2 py-2 text-left text-xs font-medium text-muted-foreground">
                      Period
                    </th>
                    {DAYS.map((d) => (
                      <th
                        key={d}
                        className={cn(
                          "rounded-lg px-2 py-2 text-xs font-medium",
                          d === TODAY ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                        )}
                      >
                        {d}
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
                        const slot = mySlots.find((s) => s.day === d && s.period === p.no)!;
                        return (
                          <td key={d}>
                            <div className={cn("rounded-lg border px-2 py-1.5 text-center", subjectColor(slot.subject))}>
                              <p className="text-xs font-semibold leading-tight">{slot.subject}</p>
                              <p className="mt-0.5 truncate text-[10px] opacity-70">
                                {teacherById(slot.teacherId).name.split(" ").slice(-1)}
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

        {/* ---------- Homework ---------- */}
        <TabsContent value="homework">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Homework & assignments</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {homework.map((h) => (
                <div key={h.id} className="flex items-center gap-3 rounded-lg border p-3">
                  <span
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-lg",
                      h.submitted ? "bg-success/10 text-success" : "bg-warning/15 text-warning"
                    )}
                  >
                    {h.submitted ? <Check className="h-4 w-4" /> : <BookOpen className="h-4 w-4" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{h.title}</p>
                    <p className="text-xs text-muted-foreground">{h.subject}</p>
                  </div>
                  {h.submitted ? (
                    <Badge variant="success">Submitted</Badge>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">Due {h.due}</Badge>
                      <Button
                        size="sm"
                        className="gap-1.5"
                        onClick={() =>
                          setHomework((prev) =>
                            prev.map((x) => (x.id === h.id ? { ...x, submitted: true } : x))
                          )
                        }
                      >
                        <Upload className="h-3.5 w-3.5" /> Submit
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------- Results ---------- */}
        <TabsContent value="results" className="space-y-4">
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <CardTitle className="text-base">Recent results</CardTitle>
              <Button variant="outline" size="sm" className="gap-1.5">
                <Download className="h-3.5 w-3.5" /> Report card (PDF)
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Test</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Score</TableHead>
                    <TableHead>Grade</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {results.map((r) => (
                    <TableRow key={r.test}>
                      <TableCell className="font-medium">{r.test}</TableCell>
                      <TableCell className="text-muted-foreground">{r.date}</TableCell>
                      <TableCell className="tabular-nums">{r.score}/{r.total}</TableCell>
                      <TableCell>
                        <Badge variant={r.grade.startsWith("A") ? "success" : "info"}>{r.grade}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex-row items-center gap-2 space-y-0">
              <CalendarRange className="h-4 w-4 text-info" />
              <CardTitle className="text-base">Mid-term date sheet</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-2 sm:grid-cols-2">
              {dateSheet.map((d) => (
                <div key={d.subject} className="flex items-center justify-between rounded-lg border p-3">
                  <div>
                    <p className="text-sm font-medium">{d.subject}</p>
                    <p className="text-xs text-muted-foreground">{d.room}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{d.date}</p>
                    <p className="text-xs text-muted-foreground">{d.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------- Fees ---------- */}
        <TabsContent value="fees">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Fee challans</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Challan</TableHead>
                    <TableHead>Period</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {challans.map((ch) => {
                    const isPaid = ch.status === "paid" || (ch.status === "unpaid" && paid);
                    return (
                      <TableRow key={ch.no}>
                        <TableCell className="font-medium">{ch.no}</TableCell>
                        <TableCell>{ch.month}</TableCell>
                        <TableCell className="tabular-nums">{formatPKR(ch.amount)}</TableCell>
                        <TableCell>
                          <Badge variant={isPaid ? "success" : "danger"}>
                            {isPaid ? "Paid" : `Due ${ch.due}`}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          {isPaid ? (
                            <Button size="sm" variant="ghost" className="gap-1.5 text-muted-foreground">
                              <Download className="h-3.5 w-3.5" /> Receipt
                            </Button>
                          ) : (
                            <div className="flex justify-end gap-1.5">
                              <Button size="sm" variant="outline" className="gap-1.5">
                                <Download className="h-3.5 w-3.5" /> Challan
                              </Button>
                              <Button size="sm" className="gap-1.5" onClick={() => setPaid(true)}>
                                <Wallet className="h-3.5 w-3.5" /> Pay online
                              </Button>
                            </div>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------- Documents ---------- */}
        <TabsContent value="documents">
          <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
            <div className="space-y-3">
              <IdCardPreview student={{ name: me.name, rollNo: me.rollNo, group: me.section }} />
              <p className="text-center text-xs text-muted-foreground">Your digital student ID</p>
            </div>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Downloads</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {[
                  { icon: FileText, label: "Roll number slip — Mid-Term 2026", desc: "Required in the examination hall" },
                  { icon: GraduationCap, label: "Enrollment certificate", desc: "Session 2026–27" },
                  { icon: FileText, label: "Report card — Term 1", desc: "Issued 15 Mar 2026" },
                  { icon: IdCard, label: "Duplicate ID card request", desc: "Processed by admin office" },
                  { icon: User, label: "Character certificate request", desc: "Processed within 3 working days" },
                ].map((d) => {
                  const Icon = d.icon;
                  return (
                    <div key={d.label} className="flex items-center gap-3 rounded-lg border p-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium">{d.label}</p>
                        <p className="text-xs text-muted-foreground">{d.desc}</p>
                      </div>
                      <Button size="sm" variant="outline" className="gap-1.5">
                        <Download className="h-3.5 w-3.5" />
                        {d.label.includes("request") ? "Request" : "PDF"}
                      </Button>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
