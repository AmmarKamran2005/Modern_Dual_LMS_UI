"use client";

import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Mail,
  Phone,
  Star,
  Users,
  GraduationCap,
  CalendarClock,
  Wallet,
  MessageSquare,
  Clock,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatPKR, getInitials } from "@/lib/utils";
import type { Teacher } from "@/lib/mock-teachers";

const resultByGroup = [
  { name: "Batch A", avg: 82 },
  { name: "Batch B", avg: 74 },
  { name: "Batch C", avg: 88 },
  { name: "Batch D", avg: 79 },
];

const schedule = [
  { day: "Monday", slots: ["9:00 Physics — G9A", "11:00 Physics — G10B"] },
  { day: "Tuesday", slots: ["10:00 Physics — G9A", "2:00 Lab — G10B"] },
  { day: "Wednesday", slots: ["9:00 Physics — G9A"] },
  { day: "Thursday", slots: ["11:00 Physics — G10B", "1:00 Physics — FSc-I"] },
  { day: "Friday", slots: ["9:00 Physics — G9A"] },
  { day: "Saturday", slots: ["10:00 Mock Test Supervision"] },
];

export function TeacherDetail({ teacher, base }: { teacher: Teacher; base: string }) {
  const router = useRouter();
  const groupWord = base.includes("coaching") ? "batches" : "classes";

  return (
    <div className="space-y-6 animate-fade-in">
      <button
        onClick={() => router.push(`${base}/teachers`)}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back to teachers
      </button>

      <Card>
        <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center">
          <Avatar className="h-20 w-20 text-xl">
            <AvatarFallback>{getInitials(teacher.name)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-semibold tracking-tight">{teacher.name}</h1>
              <Badge variant="secondary">{teacher.empNo}</Badge>
              <Badge variant={teacher.status === "active" ? "success" : "warning"}>
                {teacher.status}
              </Badge>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5"><Mail className="h-3.5 w-3.5" /> {teacher.email}</span>
              <span className="flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" /> {teacher.phone}</span>
              <span className="flex items-center gap-1.5"><Star className="h-3.5 w-3.5 fill-warning text-warning" /> {teacher.rating} rating</span>
              <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {teacher.type} · since {teacher.joinedAt}</span>
            </div>
            <div className="flex flex-wrap gap-1 pt-1">
              {teacher.subjects.map((s) => (
                <Badge key={s} variant="default" className="font-normal">{s}</Badge>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-1.5">
              <MessageSquare className="h-4 w-4" /> Message
            </Button>
            <Button className="gap-1.5">Assign {groupWord}</Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: groupWord, value: teacher.groups.toString(), icon: GraduationCap },
          { label: "Students", value: teacher.students.toString(), icon: Users },
          { label: "Avg Result", value: `${teacher.avgResult}%`, icon: CalendarClock },
          { label: "Monthly Salary", value: formatPKR(teacher.salary), icon: Wallet },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} className="p-4">
              <Icon className="mb-2 h-4 w-4 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="truncate text-lg font-semibold capitalize">{s.value}</p>
            </Card>
          );
        })}
      </div>

      <Tabs defaultValue="performance">
        <TabsList>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
          <TabsTrigger value="payroll">Payroll</TabsTrigger>
        </TabsList>

        <TabsContent value="performance" className="grid gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-base">Average result by {groupWord.slice(0, -2)}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[240px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={resultByGroup} margin={{ left: -12 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                    <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                    <Tooltip cursor={{ fill: "hsl(var(--muted))", opacity: 0.4 }} contentStyle={{ borderRadius: 8, border: "1px solid hsl(var(--border))", fontSize: 12 }} />
                    <Bar dataKey="avg" name="Avg %" radius={[6, 6, 0, 0]} fill="hsl(var(--primary))" barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">AI Teacher Insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="rounded-lg bg-success/10 p-3 text-success">
                <p className="font-medium">Strength</p>
                <p className="text-xs text-success/80">Consistently high results in Batch C (88%) — strong concept delivery.</p>
              </div>
              <div className="rounded-lg bg-warning/15 p-3 text-warning">
                <p className="font-medium">Watch-out</p>
                <p className="text-xs text-warning/80">Batch B trending down 6% — consider revision sessions.</p>
              </div>
              <div className="rounded-lg bg-info/10 p-3 text-info">
                <p className="font-medium">Reliability</p>
                <p className="text-xs text-info/80">{teacher.attendanceReliability}% on-time attendance marking.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="schedule">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Weekly timetable</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {schedule.map((d) => (
                  <div key={d.day} className="rounded-lg border p-3">
                    <p className="mb-2 text-sm font-medium">{d.day}</p>
                    <div className="space-y-1.5">
                      {d.slots.map((s) => (
                        <div key={s} className="rounded-md bg-primary/5 px-2.5 py-1.5 text-xs text-primary">
                          {s}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payroll">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Payroll summary</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg border p-4">
                <p className="text-xs text-muted-foreground">Base salary</p>
                <p className="text-xl font-semibold">{formatPKR(teacher.salary)}</p>
              </div>
              <div className="rounded-lg border p-4">
                <p className="text-xs text-muted-foreground">Allowances</p>
                <p className="text-xl font-semibold text-success">{formatPKR(teacher.salary * 0.1)}</p>
              </div>
              <div className="rounded-lg border p-4">
                <p className="text-xs text-muted-foreground">Net (last paid)</p>
                <p className="text-xl font-semibold">{formatPKR(teacher.salary * 1.05)}</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
