"use client";

import Link from "next/link";
import { ArrowRight, CalendarCheck, UserX } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  TODAY,
  absentToday,
  affectedSlotsToday,
  teacherById,
} from "@/lib/mock-timetable";

export function TodayCard() {
  const affected = affectedSlotsToday();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Today ({TODAY})</CardTitle>
        <CardDescription>Attendance & staffing at a glance</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg border p-3">
            <div className="flex items-center gap-2 text-success">
              <CalendarCheck className="h-4 w-4" />
              <span className="text-xs font-medium">Student attendance</span>
            </div>
            <p className="mt-1 text-2xl font-semibold tabular-nums">92.4%</p>
            <p className="text-xs text-muted-foreground">2,218 of 2,400 present</p>
          </div>
          <div className="rounded-lg border p-3">
            <div className="flex items-center gap-2 text-destructive">
              <UserX className="h-4 w-4" />
              <span className="text-xs font-medium">Teachers absent</span>
            </div>
            <p className="mt-1 text-2xl font-semibold tabular-nums">{absentToday.length}</p>
            <p className="text-xs text-muted-foreground">{affected.length} periods affected</p>
          </div>
        </div>

        <div className="space-y-2">
          {absentToday.map((id) => (
            <div key={id} className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2">
              <span className="text-sm">{teacherById(id).name}</span>
              <Badge variant="warning">Substitute needed</Badge>
            </div>
          ))}
        </div>

        <Link
          href="/timetable"
          className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          Arrange substitutes <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </CardContent>
    </Card>
  );
}
