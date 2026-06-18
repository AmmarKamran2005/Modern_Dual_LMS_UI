"use client";

import * as React from "react";
import {
  FileText,
  CheckCircle2,
  Clock,
  Trophy,
  Calendar,
  Users,
  Medal,
  BarChart3,
} from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CreateExamDialog } from "@/components/exams/create-exam-dialog";
import { cn } from "@/lib/utils";
import { getExams, getMeritList, type Exam, type ExamStatus } from "@/lib/mock-exams";
import type { Mode } from "@/lib/types";

const statusConfig: Record<ExamStatus, { variant: "secondary" | "info" | "warning" | "success"; label: string }> = {
  scheduled: { variant: "secondary", label: "Scheduled" },
  ongoing: { variant: "info", label: "Ongoing" },
  grading: { variant: "warning", label: "Grading" },
  published: { variant: "success", label: "Published" },
};

export function ExamsView({ mode }: { mode: Mode }) {
  const exams = React.useMemo(() => getExams(mode), [mode]);
  const merit = React.useMemo(() => getMeritList(mode === "coaching" ? 200 : 100), [mode]);

  const stats = {
    total: exams.length,
    published: exams.filter((e) => e.status === "published").length,
    pending: exams.filter((e) => e.status === "scheduled" || e.status === "grading").length,
    avgPass: Math.round(
      exams.filter((e) => e.passRate).reduce((s, e) => s + (e.passRate ?? 0), 0) /
        (exams.filter((e) => e.passRate).length || 1)
    ),
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Exams & Results"
        description="Create exams, grade, publish results, and generate merit lists."
      >
        <CreateExamDialog />
      </PageHeader>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Total Exams" value={stats.total.toString()} icon={FileText} intent="primary" />
        <StatCard label="Published" value={stats.published.toString()} icon={CheckCircle2} intent="success" />
        <StatCard label="Pending" value={stats.pending.toString()} icon={Clock} intent="warning" />
        <StatCard label="Avg Pass Rate" value={`${stats.avgPass}%`} icon={Trophy} intent="info" />
      </div>

      <Tabs defaultValue="exams">
        <TabsList>
          <TabsTrigger value="exams">Exams</TabsTrigger>
          <TabsTrigger value="merit">Merit List</TabsTrigger>
        </TabsList>

        <TabsContent value="exams">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {exams.map((e) => (
              <ExamCard key={e.id} exam={e} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="merit">
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <div className="flex items-center gap-2">
                <Medal className="h-5 w-5 text-warning" />
                <CardTitle className="text-base">
                  Top performers — {mode === "coaching" ? "MDCAT Grand Test" : "Mid-Term"}
                </CardTitle>
              </div>
              <Button variant="outline" size="sm" className="gap-1.5">
                <BarChart3 className="h-3.5 w-3.5" /> Full analytics
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-16">Rank</TableHead>
                    <TableHead>Student</TableHead>
                    <TableHead>Score</TableHead>
                    <TableHead>%</TableHead>
                    <TableHead>Grade</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {merit.map((m) => {
                    const pct = Math.round((m.score / m.total) * 100);
                    return (
                      <TableRow key={m.rank}>
                        <TableCell>
                          <span
                            className={cn(
                              "flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold",
                              m.rank === 1
                                ? "bg-warning/20 text-warning"
                                : m.rank <= 3
                                  ? "bg-primary/10 text-primary"
                                  : "bg-muted text-muted-foreground"
                            )}
                          >
                            {m.rank}
                          </span>
                        </TableCell>
                        <TableCell>
                          <p className="font-medium">{m.name}</p>
                          <p className="text-xs text-muted-foreground">{m.rollNo}</p>
                        </TableCell>
                        <TableCell className="tabular-nums">{m.score}/{m.total}</TableCell>
                        <TableCell className="tabular-nums">{pct}%</TableCell>
                        <TableCell>
                          <Badge variant={m.grade.startsWith("A") ? "success" : "info"}>{m.grade}</Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function ExamCard({ exam }: { exam: Exam }) {
  const sc = statusConfig[exam.status];
  return (
    <Card className="p-5 transition-all hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold leading-tight">{exam.title}</h3>
          <p className="mt-0.5 text-xs text-muted-foreground">{exam.group}</p>
        </div>
        <Badge variant={sc.variant}>{sc.label}</Badge>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <Badge variant="secondary" className="font-normal">{exam.type}</Badge>
        <Badge variant="secondary" className="font-normal">{exam.subject}</Badge>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {exam.date}</span>
        <span className="flex items-center gap-1.5"><FileText className="h-3.5 w-3.5" /> {exam.totalMarks} marks</span>
        <span className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5" /> {exam.students} students</span>
      </div>

      {exam.status === "published" ? (
        <div className="mt-4 grid grid-cols-3 gap-2 rounded-lg border bg-muted/30 p-3 text-center">
          <div><p className="text-sm font-semibold tabular-nums">{exam.avgScore}</p><p className="text-[10px] text-muted-foreground">Avg</p></div>
          <div><p className="text-sm font-semibold tabular-nums text-success">{exam.passRate}%</p><p className="text-[10px] text-muted-foreground">Pass</p></div>
          <div><p className="text-sm font-semibold tabular-nums">{exam.highest}</p><p className="text-[10px] text-muted-foreground">Highest</p></div>
        </div>
      ) : (
        <div className="mt-4">
          <Button
            variant="outline"
            size="sm"
            className="w-full"
          >
            {exam.status === "grading" ? "Enter marks" : exam.status === "scheduled" ? "View details" : "Monitor"}
          </Button>
        </div>
      )}
    </Card>
  );
}
