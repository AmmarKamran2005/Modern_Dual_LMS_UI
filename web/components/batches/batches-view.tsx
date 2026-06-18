"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  GraduationCap,
  Users,
  Wallet,
  Clock,
  Search,
  Calendar,
  MapPin,
  ChevronRight,
} from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { FilterSelect } from "@/components/shared/filter-select";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { CreateBatchDialog } from "@/components/batches/create-batch-dialog";
import { cn, formatPKR, getInitials } from "@/lib/utils";
import { batches, type Batch } from "@/lib/mock-groups";

function statusBadge(status: Batch["status"]) {
  const map = {
    active: { variant: "success" as const, label: "Active" },
    upcoming: { variant: "info" as const, label: "Upcoming" },
    completed: { variant: "secondary" as const, label: "Completed" },
  };
  return map[status];
}

export function BatchesView() {
  const router = useRouter();
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState("all");
  const [shift, setShift] = React.useState("all");

  const filtered = batches.filter(
    (b) =>
      (status === "all" || b.status === status) &&
      (shift === "all" || b.shift === shift) &&
      (b.name.toLowerCase().includes(query.toLowerCase()) ||
        b.teacher.toLowerCase().includes(query.toLowerCase()))
  );

  const stats = {
    total: batches.length,
    active: batches.filter((b) => b.status === "active").length,
    students: batches.reduce((s, b) => s + b.enrolled, 0),
    revenue: batches.reduce((s, b) => s + b.enrolled * b.fee, 0),
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Batches"
        description="Your core unit — subject × teacher × shift × timing."
      >
        <CreateBatchDialog />
      </PageHeader>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Batches" value={stats.total.toString()} icon={GraduationCap} intent="primary" />
        <StatCard label="Active" value={stats.active.toString()} icon={Clock} intent="success" />
        <StatCard label="Enrolled Students" value={stats.students.toLocaleString()} icon={Users} intent="info" />
        <StatCard label="Monthly Revenue" value={formatPKR(stats.revenue, { compact: true })} icon={Wallet} intent="warning" />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative w-full max-w-xs">
          <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search batches or teachers…"
            className="pl-8"
          />
        </div>
        <FilterSelect
          label="Status"
          value={status}
          onChange={setStatus}
          options={[
            { label: "Active", value: "active" },
            { label: "Upcoming", value: "upcoming" },
            { label: "Completed", value: "completed" },
          ]}
        />
        <FilterSelect
          label="Shift"
          value={shift}
          onChange={setShift}
          options={[
            { label: "Morning", value: "Morning" },
            { label: "Evening", value: "Evening" },
            { label: "Weekend", value: "Weekend" },
          ]}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((b) => {
          const fill = Math.round((b.enrolled / b.capacity) * 100);
          const sb = statusBadge(b.status);
          return (
            <Card
              key={b.id}
              onClick={() => router.push(`/coaching/batches/${b.id}`)}
              className="group cursor-pointer overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className={cn("h-1.5 bg-gradient-to-r", b.color)} />
              <div className="space-y-4 p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold leading-tight">{b.name}</h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">{b.subject}</p>
                  </div>
                  <Badge variant={sb.variant}>{sb.label}</Badge>
                </div>

                <div className="flex items-center gap-2">
                  <Avatar className="h-7 w-7">
                    <AvatarFallback className="text-[10px]">{getInitials(b.teacher)}</AvatarFallback>
                  </Avatar>
                  <span className="text-sm text-muted-foreground">{b.teacher}</span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {b.days}</span>
                  <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {b.time}</span>
                  <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {b.branch}</span>
                  <span className="flex items-center gap-1.5"><Wallet className="h-3.5 w-3.5" /> {formatPKR(b.fee)}/mo</span>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Enrollment</span>
                    <span className="font-medium tabular-nums">
                      {b.enrolled}/{b.capacity} · {fill}%
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className={cn(
                        "h-full rounded-full",
                        fill >= 90 ? "bg-success" : fill >= 60 ? "bg-primary" : "bg-warning"
                      )}
                      style={{ width: `${fill}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end pt-1 text-sm font-medium text-primary">
                  View roster
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
