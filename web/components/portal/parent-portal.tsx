"use client";

import * as React from "react";
import Link from "next/link";
import {
  LogOut,
  CalendarCheck,
  Wallet,
  FileText,
  BookOpen,
  Bell,
  MessageSquare,
  CreditCard,
  ChevronDown,
  TrendingUp,
  Check,
  Sparkles,
} from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn, formatPKR, getInitials } from "@/lib/utils";

const children = [
  { id: "c1", name: "Hamza Bilal", group: "Grade 9 — A", campus: "DHA Phase 5", attendance: 94, avgScore: 86, feeDue: 0 },
  { id: "c2", name: "Eman Bilal", group: "Grade 6 — B", campus: "DHA Phase 5", attendance: 88, avgScore: 79, feeDue: 9000 },
];

const attTrend = [
  { m: "Jan", v: 90 }, { m: "Feb", v: 93 }, { m: "Mar", v: 88 },
  { m: "Apr", v: 95 }, { m: "May", v: 92 }, { m: "Jun", v: 94 },
];

const homework = [
  { subject: "Mathematics", title: "Exercise 5.2 — Quadratic equations", due: "Tomorrow", done: false },
  { subject: "Physics", title: "Lab report: Ohm's law", due: "Thu", done: false },
  { subject: "English", title: "Essay: My role model (300 words)", due: "Done", done: true },
];

const results = [
  { test: "Mid-Term Mathematics", score: 88, grade: "A" },
  { test: "Physics Monthly", score: 82, grade: "A" },
  { test: "Chemistry Quiz", score: 74, grade: "B" },
];

const announcements = [
  { title: "Parent-Teacher Meeting", body: "Saturday 22 Jun, 10 AM – 1 PM. Book your slot.", time: "2h ago", intent: "info" as const },
  { title: "Summer break", body: "School closes 1 Jul, reopens 15 Aug.", time: "1d ago", intent: "warning" as const },
];

export function ParentPortal() {
  const [child, setChild] = React.useState(children[0]);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Child switcher header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Parent Portal</p>
          <h1 className="text-2xl font-semibold tracking-tight">Welcome, Mr. Bilal</h1>
        </div>
        <div className="flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="h-12 gap-3 px-3">
              <Avatar className="h-8 w-8"><AvatarFallback>{getInitials(child.name)}</AvatarFallback></Avatar>
              <div className="text-left">
                <p className="text-sm font-medium leading-none">{child.name}</p>
                <p className="text-xs text-muted-foreground">{child.group}</p>
              </div>
              <ChevronDown className="h-4 w-4 opacity-60" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-60">
            {children.map((c) => (
              <DropdownMenuItem key={c.id} onClick={() => setChild(c)} className="gap-3 py-2">
                <Avatar className="h-8 w-8"><AvatarFallback>{getInitials(c.name)}</AvatarFallback></Avatar>
                <div>
                  <p className="text-sm font-medium">{c.name}</p>
                  <p className="text-xs text-muted-foreground">{c.group} · {c.campus}</p>
                </div>
                {child.id === c.id && <Check className="ml-auto h-4 w-4 text-primary" />}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <Button variant="outline" size="icon" asChild aria-label="Logout" className="h-12 w-12">
          <Link href="/portal/login">
            <LogOut className="h-4 w-4" />
          </Link>
        </Button>
        </div>
      </div>

      {/* Alert cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Attendance", value: `${child.attendance}%`, icon: CalendarCheck, intent: "success" as const },
          { label: "Avg Score", value: `${child.avgScore}%`, icon: TrendingUp, intent: "primary" as const },
          { label: "Fee Due", value: child.feeDue ? formatPKR(child.feeDue) : "Cleared", icon: Wallet, intent: child.feeDue ? ("danger" as const) : ("success" as const) },
          { label: "Homework", value: `${homework.filter((h) => !h.done).length} pending`, icon: BookOpen, intent: "warning" as const },
        ].map((s) => {
          const Icon = s.icon;
          const tone = {
            success: "bg-success/10 text-success",
            primary: "bg-primary/10 text-primary",
            danger: "bg-destructive/10 text-destructive",
            warning: "bg-warning/15 text-warning",
          }[s.intent];
          return (
            <Card key={s.label} className="p-4">
              <span className={cn("mb-3 flex h-9 w-9 items-center justify-center rounded-lg", tone)}>
                <Icon className="h-4 w-4" />
              </span>
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="text-lg font-semibold">{s.value}</p>
            </Card>
          );
        })}
      </div>

      {child.feeDue > 0 && (
        <Card className="border-destructive/30 bg-destructive/5">
          <CardContent className="flex flex-col items-start gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
                <Wallet className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-medium">Fee due: {formatPKR(child.feeDue)}</p>
                <p className="text-xs text-muted-foreground">June 2026 tuition · due 10 Jun</p>
              </div>
            </div>
            <Button className="gap-2"><CreditCard className="h-4 w-4" /> Pay now</Button>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="results">Results</TabsTrigger>
          <TabsTrigger value="homework">Homework</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="grid gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader><CardTitle className="text-base">Attendance trend</CardTitle></CardHeader>
            <CardContent>
              <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={attTrend}>
                    <defs>
                      <linearGradient id="pAtt" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="m" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                    <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid hsl(var(--border))", fontSize: 12 }} />
                    <Area type="monotone" dataKey="v" name="Attendance %" stroke="hsl(var(--primary))" strokeWidth={2} fill="url(#pAtt)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex-row items-center gap-2 space-y-0">
              <Bell className="h-4 w-4 text-primary" />
              <CardTitle className="text-base">Announcements</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {announcements.map((a) => (
                <div key={a.title} className="rounded-lg border p-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">{a.title}</p>
                    <Badge variant={a.intent}>{a.time}</Badge>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{a.body}</p>
                </div>
              ))}
              <Button variant="outline" className="w-full gap-2">
                <MessageSquare className="h-4 w-4" /> Message teacher
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="results">
          <Card>
            <CardHeader className="flex-row items-center gap-2 space-y-0">
              <Sparkles className="h-4 w-4 text-primary" />
              <CardTitle className="text-base">Recent results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {results.map((r) => (
                <div key={r.test} className="flex items-center gap-3 rounded-lg border p-3">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <p className="flex-1 text-sm font-medium">{r.test}</p>
                  <span className="text-sm tabular-nums text-muted-foreground">{r.score}%</span>
                  <Badge variant={r.grade.startsWith("A") ? "success" : "info"}>{r.grade}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="homework">
          <Card>
            <CardHeader><CardTitle className="text-base">Homework & diary</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {homework.map((h) => (
                <div key={h.title} className="flex items-center gap-3 rounded-lg border p-3">
                  <span className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-lg",
                    h.done ? "bg-success/10 text-success" : "bg-warning/15 text-warning"
                  )}>
                    {h.done ? <Check className="h-4 w-4" /> : <BookOpen className="h-4 w-4" />}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{h.title}</p>
                    <p className="text-xs text-muted-foreground">{h.subject}</p>
                  </div>
                  <Badge variant={h.done ? "success" : "secondary"}>{h.due}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
