"use client";

import * as React from "react";
import {
  Building2,
  Users,
  Layers,
  BookOpen,
  Plus,
  DoorOpen,
  ChevronDown,
} from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { FilterSelect } from "@/components/shared/filter-select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn, getInitials } from "@/lib/utils";
import { classes } from "@/lib/mock-groups";

export function ClassesView() {
  const [campus, setCampus] = React.useState("all");
  const [expanded, setExpanded] = React.useState<string | null>(classes[0]?.id ?? null);

  const campusOptions = Array.from(new Set(classes.map((c) => c.campus))).map((c) => ({
    label: c,
    value: c,
  }));

  const filtered = classes.filter((c) => campus === "all" || c.campus === campus);

  const stats = {
    classes: classes.length,
    sections: classes.reduce((s, c) => s + c.sections.length, 0),
    students: classes.reduce(
      (s, c) => s + c.sections.reduce((x, sec) => x + sec.students, 0),
      0
    ),
    campuses: new Set(classes.map((c) => c.campus)).size,
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Classes & Sections"
        description="Manage grades, sections, class incharges, and enrollment."
      >
        <Button className="gap-2">
          <Plus className="h-4 w-4" /> Add Class
        </Button>
      </PageHeader>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Classes" value={stats.classes.toString()} icon={Layers} intent="primary" />
        <StatCard label="Sections" value={stats.sections.toString()} icon={DoorOpen} intent="info" />
        <StatCard label="Students" value={stats.students.toLocaleString()} icon={Users} intent="success" />
        <StatCard label="Campuses" value={stats.campuses.toString()} icon={Building2} intent="warning" />
      </div>

      <FilterSelect label="Campus" value={campus} onChange={setCampus} options={campusOptions} />

      <div className="space-y-3">
        {filtered.map((c) => {
          const total = c.sections.reduce((s, sec) => s + sec.students, 0);
          const isOpen = expanded === c.id;
          return (
            <Card key={c.id}>
              <button
                onClick={() => setExpanded(isOpen ? null : c.id)}
                className="flex w-full items-center gap-4 p-5 text-left"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Layers className="h-6 w-6" />
                </span>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{c.grade}</h3>
                    <Badge variant="secondary">{c.sections.length} sections</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {c.campus} · {c.session}
                  </p>
                </div>
                <div className="hidden items-center gap-6 sm:flex">
                  <div className="text-center">
                    <p className="text-lg font-semibold tabular-nums">{total}</p>
                    <p className="text-xs text-muted-foreground">students</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-semibold tabular-nums">{c.subjects}</p>
                    <p className="text-xs text-muted-foreground">subjects</p>
                  </div>
                </div>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 text-muted-foreground transition-transform",
                    isOpen && "rotate-180"
                  )}
                />
              </button>

              {isOpen && (
                <CardContent className="border-t pt-4">
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {c.sections.map((sec) => (
                      <div
                        key={sec.name}
                        className="flex items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50"
                      >
                        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-violet-500 text-sm font-semibold text-white">
                          {sec.name}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium">Section {sec.name}</p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Avatar className="h-4 w-4"><AvatarFallback className="text-[8px]">{getInitials(sec.incharge)}</AvatarFallback></Avatar>
                            <span className="truncate">{sec.incharge}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold tabular-nums">{sec.students}</p>
                          <p className="text-[11px] text-muted-foreground">{sec.room}</p>
                        </div>
                      </div>
                    ))}
                    <button className="flex items-center justify-center gap-1.5 rounded-lg border border-dashed p-3 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary">
                      <Plus className="h-4 w-4" /> Add section
                    </button>
                  </div>
                </CardContent>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
