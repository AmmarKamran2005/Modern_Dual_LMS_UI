"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Users,
  GraduationCap,
  Star,
  CalendarClock,
  Download,
  MoreHorizontal,
  Mail,
} from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { DataTable, type Column } from "@/components/shared/data-table";
import { FilterSelect } from "@/components/shared/filter-select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AddTeacherDialog } from "@/components/teachers/add-teacher-dialog";
import { getInitials } from "@/lib/utils";
import { getTeachers, type Teacher } from "@/lib/mock-teachers";
import type { Mode } from "@/lib/types";

function TeacherStatusBadge({ status }: { status: Teacher["status"] }) {
  const map = {
    active: { variant: "success" as const, label: "Active" },
    "on-leave": { variant: "warning" as const, label: "On leave" },
    inactive: { variant: "secondary" as const, label: "Inactive" },
  };
  const c = map[status];
  return <Badge variant={c.variant}>{c.label}</Badge>;
}

export function TeachersView({ mode }: { mode: Mode }) {
  const router = useRouter();
  const all = React.useMemo(() => getTeachers(mode), [mode]);
  const [status, setStatus] = React.useState("all");
  const [subject, setSubject] = React.useState("all");

  const base = mode === "coaching" ? "/coaching" : "/school";
  const groupWord = mode === "coaching" ? "Batches" : "Classes";

  const subjectOptions = React.useMemo(
    () =>
      Array.from(new Set(all.flatMap((t) => t.subjects))).map((s) => ({
        label: s,
        value: s,
      })),
    [all]
  );

  const filtered = React.useMemo(
    () =>
      all.filter(
        (t) =>
          (status === "all" || t.status === status) &&
          (subject === "all" || t.subjects.includes(subject))
      ),
    [all, status, subject]
  );

  const stats = React.useMemo(() => {
    const active = all.filter((t) => t.status === "active").length;
    const avgResult = all.reduce((s, t) => s + t.avgResult, 0) / (all.length || 1);
    const avgRating = all.reduce((s, t) => s + t.rating, 0) / (all.length || 1);
    return { total: all.length, active, avgResult, avgRating };
  }, [all]);

  const columns: Column<Teacher>[] = [
    {
      key: "name",
      header: "Teacher",
      sortValue: (t) => t.name,
      cell: (t) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9">
            <AvatarFallback>{getInitials(t.name)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium">{t.name}</p>
            <p className="text-xs text-muted-foreground">{t.empNo} · {t.type}</p>
          </div>
        </div>
      ),
    },
    {
      key: "subjects",
      header: "Subjects",
      cell: (t) => (
        <div className="flex flex-wrap gap-1">
          {t.subjects.map((s) => (
            <Badge key={s} variant="secondary" className="font-normal">
              {s}
            </Badge>
          ))}
        </div>
      ),
    },
    {
      key: "groups",
      header: groupWord,
      sortValue: (t) => t.groups,
      cell: (t) => (
        <span className="text-sm">
          {t.groups} {groupWord.toLowerCase()} · {t.students} students
        </span>
      ),
    },
    {
      key: "avgResult",
      header: "Avg Result",
      sortValue: (t) => t.avgResult,
      cell: (t) => (
        <span
          className={`font-medium tabular-nums ${
            t.avgResult >= 75 ? "text-success" : t.avgResult >= 60 ? "text-warning" : "text-destructive"
          }`}
        >
          {t.avgResult}%
        </span>
      ),
    },
    {
      key: "rating",
      header: "Rating",
      sortValue: (t) => t.rating,
      cell: (t) => (
        <span className="inline-flex items-center gap-1 text-sm tabular-nums">
          <Star className="h-3.5 w-3.5 fill-warning text-warning" /> {t.rating}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      sortValue: (t) => t.status,
      cell: (t) => <TeacherStatusBadge status={t.status} />,
    },
    {
      key: "actions",
      header: "",
      cell: (t) => (
        <div onClick={(e) => e.stopPropagation()}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon-sm">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => router.push(`${base}/teachers/${t.id}`)}>
                View profile
              </DropdownMenuItem>
              <DropdownMenuItem>Assign to {groupWord.toLowerCase()}</DropdownMenuItem>
              <DropdownMenuItem>View payroll</DropdownMenuItem>
              <DropdownMenuItem>Message</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Teachers"
        description="Manage faculty, assignments, performance, and payroll."
      >
        <Button variant="outline" className="gap-2">
          <Download className="h-4 w-4" /> Export
        </Button>
        <AddTeacherDialog />
      </PageHeader>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Teachers" value={stats.total.toString()} icon={Users} intent="primary" />
        <StatCard label="Active" value={stats.active.toString()} icon={GraduationCap} intent="success" />
        <StatCard label="Avg Student Result" value={`${stats.avgResult.toFixed(1)}%`} icon={CalendarClock} intent="info" />
        <StatCard label="Avg Rating" value={stats.avgRating.toFixed(1)} icon={Star} intent="warning" />
      </div>

      <DataTable
        data={filtered}
        columns={columns}
        getRowId={(t) => t.id}
        searchAccessor={(t) => `${t.name} ${t.empNo} ${t.subjects.join(" ")}`}
        searchPlaceholder="Search teachers…"
        onRowClick={(t) => router.push(`${base}/teachers/${t.id}`)}
        toolbar={
          <>
            <FilterSelect
              label="Status"
              value={status}
              onChange={setStatus}
              options={[
                { label: "Active", value: "active" },
                { label: "On leave", value: "on-leave" },
                { label: "Inactive", value: "inactive" },
              ]}
            />
            <FilterSelect
              label="Subject"
              value={subject}
              onChange={setSubject}
              options={subjectOptions}
            />
          </>
        }
        bulkActions={(ids, clear) => (
          <Button variant="outline" size="sm" className="gap-1.5" onClick={clear}>
            <Mail className="h-3.5 w-3.5" /> Message ({ids.length})
          </Button>
        )}
      />
    </div>
  );
}
