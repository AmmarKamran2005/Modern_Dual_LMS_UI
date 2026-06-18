"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Users,
  UserCheck,
  Wallet,
  TrendingUp,
  Download,
  Send,
  MoreHorizontal,
} from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { DataTable, type Column } from "@/components/shared/data-table";
import { FilterSelect } from "@/components/shared/filter-select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  FeeStatusBadge,
  StudentStatusBadge,
} from "@/components/students/student-badges";
import { AddStudentDialog } from "@/components/students/add-student-dialog";
import { formatPKR, getInitials } from "@/lib/utils";
import { getStudents, type Student } from "@/lib/mock-students";
import type { Mode } from "@/lib/types";

export function StudentsView({ mode }: { mode: Mode }) {
  const router = useRouter();
  const all = React.useMemo(() => getStudents(mode), [mode]);

  const [status, setStatus] = React.useState("all");
  const [fee, setFee] = React.useState("all");
  const [group, setGroup] = React.useState("all");

  const groupLabel = mode === "coaching" ? "Batch" : "Class";
  const base = mode === "coaching" ? "/coaching" : "/school";

  const groupOptions = React.useMemo(
    () =>
      Array.from(new Set(all.map((s) => s.group))).map((g) => ({
        label: g,
        value: g,
      })),
    [all]
  );

  const filtered = React.useMemo(
    () =>
      all.filter(
        (s) =>
          (status === "all" || s.status === status) &&
          (fee === "all" || s.feeStatus === fee) &&
          (group === "all" || s.group === group)
      ),
    [all, status, fee, group]
  );

  const stats = React.useMemo(() => {
    const active = all.filter((s) => s.status === "active").length;
    const overdue = all.filter((s) => s.feeStatus === "overdue");
    const overdueAmt = overdue.reduce((sum, s) => sum + s.feeBalance, 0);
    const avgAtt =
      all.reduce((sum, s) => sum + s.attendance, 0) / (all.length || 1);
    return { total: all.length, active, overdueAmt, overdueCount: overdue.length, avgAtt };
  }, [all]);

  const columns: Column<Student>[] = [
    {
      key: "name",
      header: "Student",
      sortValue: (s) => s.name,
      cell: (s) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9">
            <AvatarFallback>{getInitials(s.name)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="truncate font-medium text-foreground">{s.name}</p>
            <p className="text-xs text-muted-foreground">{s.rollNo}</p>
          </div>
        </div>
      ),
    },
    {
      key: "group",
      header: groupLabel,
      sortValue: (s) => s.group,
      cell: (s) => (
        <div>
          <p className="text-sm">{s.group}</p>
          <p className="text-xs text-muted-foreground">{s.branch}</p>
        </div>
      ),
    },
    {
      key: "attendance",
      header: "Attendance",
      sortValue: (s) => s.attendance,
      cell: (s) => (
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
            <div
              className={`h-full rounded-full ${
                s.attendance >= 85
                  ? "bg-success"
                  : s.attendance >= 75
                    ? "bg-warning"
                    : "bg-destructive"
              }`}
              style={{ width: `${s.attendance}%` }}
            />
          </div>
          <span className="text-sm tabular-nums">{s.attendance}%</span>
        </div>
      ),
    },
    {
      key: "fee",
      header: "Fee",
      sortValue: (s) => s.feeBalance,
      cell: (s) => (
        <div className="flex flex-col gap-1">
          <FeeStatusBadge status={s.feeStatus} />
          {s.feeBalance > 0 && (
            <span className="text-xs text-muted-foreground">
              {formatPKR(s.feeBalance)} due
            </span>
          )}
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      sortValue: (s) => s.status,
      cell: (s) => <StudentStatusBadge status={s.status} />,
    },
    {
      key: "actions",
      header: "",
      cell: (s) => (
        <div onClick={(e) => e.stopPropagation()}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon-sm">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => router.push(`${base}/students/${s.id}`)}>
                View profile
              </DropdownMenuItem>
              <DropdownMenuItem>Collect fee</DropdownMenuItem>
              <DropdownMenuItem>Send message</DropdownMenuItem>
              <DropdownMenuItem>Print ID card</DropdownMenuItem>
              <DropdownMenuItem className="text-destructive focus:text-destructive">
                Withdraw
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Students"
        description={`Manage ${mode === "coaching" ? "academy" : "school"} students, enrollments, and fee status.`}
      >
        <Button variant="outline" className="gap-2">
          <Download className="h-4 w-4" /> Export
        </Button>
        <AddStudentDialog mode={mode} />
      </PageHeader>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Students" value={stats.total.toLocaleString()} icon={Users} intent="primary" />
        <StatCard label="Active" value={stats.active.toLocaleString()} icon={UserCheck} intent="success" />
        <StatCard
          label="Fees Overdue"
          value={formatPKR(stats.overdueAmt, { compact: true })}
          icon={Wallet}
          intent="danger"
          hint={`${stats.overdueCount} students`}
        />
        <StatCard
          label="Avg Attendance"
          value={`${stats.avgAtt.toFixed(1)}%`}
          icon={TrendingUp}
          intent="info"
        />
      </div>

      <DataTable
        data={filtered}
        columns={columns}
        getRowId={(s) => s.id}
        searchAccessor={(s) => `${s.name} ${s.rollNo} ${s.phone} ${s.group}`}
        searchPlaceholder="Search by name, roll no, phone…"
        onRowClick={(s) => router.push(`${base}/students/${s.id}`)}
        toolbar={
          <>
            <FilterSelect
              label="Status"
              value={status}
              onChange={setStatus}
              options={[
                { label: "Active", value: "active" },
                { label: "Inactive", value: "inactive" },
                { label: "Alumni", value: "alumni" },
              ]}
            />
            <FilterSelect
              label="Fee"
              value={fee}
              onChange={setFee}
              options={[
                { label: "Paid", value: "paid" },
                { label: "Partial", value: "partial" },
                { label: "Overdue", value: "overdue" },
              ]}
            />
            <FilterSelect
              label={groupLabel}
              value={group}
              onChange={setGroup}
              options={groupOptions}
            />
          </>
        }
        bulkActions={(ids, clear) => (
          <>
            <Button variant="outline" size="sm" className="gap-1.5" onClick={clear}>
              <Send className="h-3.5 w-3.5" /> Message ({ids.length})
            </Button>
            <Button variant="outline" size="sm" className="gap-1.5" onClick={clear}>
              <Wallet className="h-3.5 w-3.5" /> Fee reminder
            </Button>
          </>
        )}
      />
    </div>
  );
}
