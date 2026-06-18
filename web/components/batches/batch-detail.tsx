"use client";

import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Users,
  Clock,
  Calendar,
  MapPin,
  Wallet,
  UserPlus,
  CalendarCheck,
  ClipboardList,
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
import { FeeStatusBadge } from "@/components/students/student-badges";
import { cn, formatPKR, getInitials } from "@/lib/utils";
import { coachingStudents } from "@/lib/mock-students";
import type { Batch } from "@/lib/mock-groups";

export function BatchDetail({ batch }: { batch: Batch }) {
  const router = useRouter();
  const fill = Math.round((batch.enrolled / batch.capacity) * 100);
  const roster = coachingStudents.slice(0, Math.min(batch.enrolled, 12));

  return (
    <div className="space-y-6 animate-fade-in">
      <button
        onClick={() => router.push("/coaching/batches")}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back to batches
      </button>

      <Card className="overflow-hidden">
        <div className={cn("h-1.5 bg-gradient-to-r", batch.color)} />
        <CardContent className="flex flex-col gap-5 p-6 lg:flex-row lg:items-center">
          <div className="flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-semibold tracking-tight">{batch.name}</h1>
              <Badge variant="success">{batch.status}</Badge>
              <Badge variant="secondary">{batch.subject}</Badge>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {batch.days}</span>
              <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {batch.time}</span>
              <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {batch.branch}</span>
              <span className="flex items-center gap-1.5"><Wallet className="h-3.5 w-3.5" /> {formatPKR(batch.fee)}/mo</span>
            </div>
            <div className="flex items-center gap-2 pt-1">
              <Avatar className="h-7 w-7"><AvatarFallback className="text-[10px]">{getInitials(batch.teacher)}</AvatarFallback></Avatar>
              <span className="text-sm">{batch.teacher}</span>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Button className="gap-1.5"><UserPlus className="h-4 w-4" /> Add students</Button>
            <Button variant="outline" className="gap-1.5"><CalendarCheck className="h-4 w-4" /> Mark attendance</Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Enrolled", value: `${batch.enrolled}/${batch.capacity}`, icon: Users },
          { label: "Fill rate", value: `${fill}%`, icon: ClipboardList },
          { label: "Monthly revenue", value: formatPKR(batch.enrolled * batch.fee, { compact: true }), icon: Wallet },
          { label: "Started", value: batch.startDate, icon: Calendar },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} className="p-4">
              <Icon className="mb-2 h-4 w-4 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="text-lg font-semibold tabular-nums">{s.value}</p>
            </Card>
          );
        })}
      </div>

      <Tabs defaultValue="roster">
        <TabsList>
          <TabsTrigger value="roster">Roster</TabsTrigger>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
          <TabsTrigger value="fees">Fees</TabsTrigger>
        </TabsList>

        <TabsContent value="roster">
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <CardTitle className="text-base">Enrolled students ({roster.length})</CardTitle>
              <Button size="sm" variant="outline" className="gap-1.5"><UserPlus className="h-3.5 w-3.5" /> Add</Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead>Roll No</TableHead>
                    <TableHead>Attendance</TableHead>
                    <TableHead>Fee</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {roster.map((s) => (
                    <TableRow
                      key={s.id}
                      className="cursor-pointer"
                      onClick={() => router.push(`/coaching/students/${s.id}`)}
                    >
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8"><AvatarFallback>{getInitials(s.name)}</AvatarFallback></Avatar>
                          <span className="font-medium">{s.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{s.rollNo}</TableCell>
                      <TableCell className="tabular-nums">{s.attendance}%</TableCell>
                      <TableCell><FeeStatusBadge status={s.feeStatus} /></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="schedule">
          <Card>
            <CardHeader><CardTitle className="text-base">Weekly schedule</CardTitle></CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                  <div key={d} className="rounded-lg border p-3 text-center">
                    <p className="text-xs text-muted-foreground">{d}</p>
                    <p className="mt-1 rounded-md bg-primary/5 px-2 py-1.5 text-xs font-medium text-primary">
                      {batch.time}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="fees">
          <Card>
            <CardHeader><CardTitle className="text-base">Fee summary</CardTitle></CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg border p-4">
                <p className="text-xs text-muted-foreground">Expected / month</p>
                <p className="text-xl font-semibold">{formatPKR(batch.enrolled * batch.fee, { compact: true })}</p>
              </div>
              <div className="rounded-lg border p-4">
                <p className="text-xs text-muted-foreground">Collected</p>
                <p className="text-xl font-semibold text-success">{formatPKR(batch.enrolled * batch.fee * 0.88, { compact: true })}</p>
              </div>
              <div className="rounded-lg border p-4">
                <p className="text-xs text-muted-foreground">Outstanding</p>
                <p className="text-xl font-semibold text-destructive">{formatPKR(batch.enrolled * batch.fee * 0.12, { compact: true })}</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
