"use client";

import * as React from "react";
import { IdCard, Ticket, Printer, Download, Layers } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  AdmitCardPreview,
  IdCardPreview,
} from "@/components/cards/card-previews";
import { cn, getInitials } from "@/lib/utils";
import { schoolStudents } from "@/lib/mock-students";
import { applications } from "@/lib/mock-admissions";

export function CardsView() {
  const students = schoolStudents.slice(0, 8);
  const applicants = applications.filter((a) =>
    ["admit-issued", "test-taken", "selected", "voucher-issued"].includes(a.status)
  );

  const [studentId, setStudentId] = React.useState(students[0].id);
  const [applicantId, setApplicantId] = React.useState(applicants[0]?.id);

  const student = students.find((s) => s.id === studentId)!;
  const applicant = applicants.find((a) => a.id === applicantId) ?? applicants[0];

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Cards & Documents"
        description="Generate student ID cards, entry-test admit cards, and enrollment documents."
      />

      <Tabs defaultValue="id">
        <TabsList>
          <TabsTrigger value="id" className="gap-1.5">
            <IdCard className="h-3.5 w-3.5" /> Student ID Cards
          </TabsTrigger>
          <TabsTrigger value="admit" className="gap-1.5">
            <Ticket className="h-3.5 w-3.5" /> Admit Cards
          </TabsTrigger>
        </TabsList>

        {/* ---------- ID cards ---------- */}
        <TabsContent value="id">
          <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
            <Card>
              <CardHeader className="flex-row items-center justify-between space-y-0">
                <CardTitle className="text-base">Select student</CardTitle>
                <Button variant="outline" size="sm" className="gap-1.5">
                  <Layers className="h-3.5 w-3.5" /> Generate all (batch)
                </Button>
              </CardHeader>
              <CardContent className="space-y-1.5">
                {students.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setStudentId(s.id)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-lg border px-3 py-2 text-left transition-colors",
                      studentId === s.id
                        ? "border-primary bg-primary/5"
                        : "border-transparent hover:bg-muted/60"
                    )}
                  >
                    <Avatar className="h-9 w-9">
                      <AvatarFallback>{getInitials(s.name)}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{s.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {s.rollNo} · {s.group}
                      </p>
                    </div>
                    <Badge variant={s.status === "active" ? "success" : "secondary"}>
                      {s.status}
                    </Badge>
                  </button>
                ))}
              </CardContent>
            </Card>

            <div className="space-y-3">
              <IdCardPreview student={student} />
              <div className="flex gap-2">
                <Button className="flex-1 gap-1.5">
                  <Printer className="h-4 w-4" /> Print
                </Button>
                <Button variant="outline" className="flex-1 gap-1.5">
                  <Download className="h-4 w-4" /> PDF
                </Button>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* ---------- Admit cards ---------- */}
        <TabsContent value="admit">
          <div className="grid gap-5 lg:grid-cols-[300px_1fr]">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Candidates</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1.5">
                {applicants.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => setApplicantId(a.id)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-lg border px-3 py-2 text-left transition-colors",
                      applicantId === a.id
                        ? "border-primary bg-primary/5"
                        : "border-transparent hover:bg-muted/60"
                    )}
                  >
                    <Avatar className="h-9 w-9">
                      <AvatarFallback>{getInitials(a.name)}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{a.name}</p>
                      <p className="text-xs text-muted-foreground">{a.appNo}</p>
                    </div>
                  </button>
                ))}
              </CardContent>
            </Card>

            <div className="space-y-3">
              {applicant && <AdmitCardPreview app={applicant} />}
              <div className="flex justify-end gap-2">
                <Button variant="outline" className="gap-1.5">
                  <Download className="h-4 w-4" /> PDF
                </Button>
                <Button className="gap-1.5">
                  <Printer className="h-4 w-4" /> Print
                </Button>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
