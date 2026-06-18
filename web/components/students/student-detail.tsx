"use client";

import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Phone,
  Mail,
  Wallet,
  CalendarCheck,
  FileText,
  MessageSquare,
  IdCard,
  Pencil,
  MapPin,
  User,
} from "lucide-react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
import {
  FeeStatusBadge,
  StudentStatusBadge,
} from "@/components/students/student-badges";
import { Badge } from "@/components/ui/badge";
import { formatPKR, getInitials } from "@/lib/utils";
import type { Student } from "@/lib/mock-students";

const attendanceTrend = [
  { m: "Jan", v: 88 },
  { m: "Feb", v: 92 },
  { m: "Mar", v: 85 },
  { m: "Apr", v: 90 },
  { m: "May", v: 94 },
  { m: "Jun", v: 91 },
];

const feeHistory = [
  { id: "INV-2041", month: "June 2026", amount: 12000, status: "paid" as const, date: "05 Jun" },
  { id: "INV-2018", month: "May 2026", amount: 12000, status: "paid" as const, date: "04 May" },
  { id: "INV-1996", month: "April 2026", amount: 12000, status: "partial" as const, date: "12 Apr" },
];

const results = [
  { test: "Physics Weekly #14", score: 82, total: 100, grade: "A" },
  { test: "Chemistry Mock #6", score: 74, total: 100, grade: "B" },
  { test: "Biology Grand Test", score: 88, total: 100, grade: "A+" },
];

export function StudentDetail({ student, base }: { student: Student; base: string }) {
  const router = useRouter();

  return (
    <div className="space-y-6 animate-fade-in">
      <button
        onClick={() => router.push(`${base}/students`)}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back to students
      </button>

      {/* Header card */}
      <Card>
        <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center">
          <Avatar className="h-20 w-20 text-xl">
            <AvatarFallback>{getInitials(student.name)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-semibold tracking-tight">{student.name}</h1>
              <StudentStatusBadge status={student.status} />
              <Badge variant="secondary">{student.rollNo}</Badge>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <User className="h-3.5 w-3.5" /> {student.gender}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" /> {student.branch}
              </span>
              <span className="flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5" /> {student.phone}
              </span>
              <span className="flex items-center gap-1.5">
                <CalendarCheck className="h-3.5 w-3.5" /> Joined {student.joinedAt}
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" className="gap-1.5">
              <MessageSquare className="h-4 w-4" /> Message
            </Button>
            <Button variant="outline" className="gap-1.5">
              <IdCard className="h-4 w-4" /> ID Card
            </Button>
            <Button className="gap-1.5">
              <Wallet className="h-4 w-4" /> Collect Fee
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Quick stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Attendance", value: `${student.attendance}%`, icon: CalendarCheck },
          { label: "Avg Score", value: `${student.avgScore}%`, icon: FileText },
          { label: "Fee Balance", value: formatPKR(student.feeBalance), icon: Wallet },
          { label: "Group", value: student.group, icon: User },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} className="p-4">
              <Icon className="mb-2 h-4 w-4 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="truncate text-lg font-semibold">{s.value}</p>
            </Card>
          );
        })}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
          <TabsTrigger value="fees">Fees</TabsTrigger>
          <TabsTrigger value="results">Results</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Guardian & Contact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              {[
                { icon: User, label: "Guardian", value: student.guardian },
                { icon: Phone, label: "Phone", value: student.phone },
                { icon: Mail, label: "Email", value: `${student.name.split(" ")[0].toLowerCase()}@email.com` },
                { icon: MapPin, label: "Branch", value: student.branch },
              ].map((r) => {
                const Icon = r.icon;
                return (
                  <div key={r.label} className="flex items-center justify-between border-b pb-2 last:border-0">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <Icon className="h-4 w-4" /> {r.label}
                    </span>
                    <span className="font-medium">{r.value}</span>
                  </div>
                );
              })}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Attendance Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[180px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={attendanceTrend}>
                    <defs>
                      <linearGradient id="attFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="m"
                      tickLine={false}
                      axisLine={false}
                      tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: 8,
                        border: "1px solid hsl(var(--border))",
                        fontSize: 12,
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="v"
                      stroke="hsl(var(--primary))"
                      strokeWidth={2}
                      fill="url(#attFill)"
                      name="Attendance %"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="attendance">
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <CardTitle className="text-base">Monthly attendance</CardTitle>
              <Badge variant={student.attendance >= 85 ? "success" : "warning"}>
                {student.attendance}% overall
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
                {attendanceTrend.map((m) => (
                  <div key={m.m} className="rounded-lg border p-3 text-center">
                    <p className="text-xs text-muted-foreground">{m.m}</p>
                    <p className="text-lg font-semibold tabular-nums">{m.v}%</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="fees">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Fee history</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Invoice</TableHead>
                    <TableHead>Period</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {feeHistory.map((f) => (
                    <TableRow key={f.id}>
                      <TableCell className="font-medium">{f.id}</TableCell>
                      <TableCell>{f.month}</TableCell>
                      <TableCell className="tabular-nums">{formatPKR(f.amount)}</TableCell>
                      <TableCell>
                        <FeeStatusBadge status={f.status} />
                      </TableCell>
                      <TableCell className="text-muted-foreground">{f.date}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="results">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Recent results</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Test</TableHead>
                    <TableHead>Score</TableHead>
                    <TableHead>Grade</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {results.map((r) => (
                    <TableRow key={r.test}>
                      <TableCell className="font-medium">{r.test}</TableCell>
                      <TableCell className="tabular-nums">
                        {r.score}/{r.total}
                      </TableCell>
                      <TableCell>
                        <Badge variant={r.grade.startsWith("A") ? "success" : "info"}>
                          {r.grade}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
