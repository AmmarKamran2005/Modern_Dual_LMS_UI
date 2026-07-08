"use client";

import * as React from "react";
import {
  UserPlus,
  FileCheck,
  Trophy,
  GraduationCap,
  Check,
  X,
  Printer,
  Eye,
  Ticket,
  Wallet,
  Globe,
  CalendarRange,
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
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { AdmitCardPreview } from "@/components/cards/card-previews";
import { cn, formatPKR } from "@/lib/utils";
import { INSTITUTE } from "@/lib/institute";
import {
  applications as seed,
  meritScore,
  statusMeta,
  type AdmissionApplication,
  type ApplicationStatus,
} from "@/lib/mock-admissions";

export function AdmissionsAdmin() {
  const [apps, setApps] = React.useState<AdmissionApplication[]>(seed);
  const [campaignOpen, setCampaignOpen] = React.useState(true);
  const [preview, setPreview] = React.useState<AdmissionApplication | null>(null);

  const setStatus = (id: string, status: ApplicationStatus, extra?: Partial<AdmissionApplication>) =>
    setApps((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status, ...extra } : a))
    );

  const counts = {
    total: apps.filter((a) => a.status !== "rejected").length,
    pending: apps.filter((a) => a.status === "submitted" || a.status === "review").length,
    test: apps.filter((a) => ["test-approved", "admit-issued"].includes(a.status)).length,
    selected: apps.filter((a) => ["selected", "voucher-issued"].includes(a.status)).length,
    enrolled: apps.filter((a) => a.status === "enrolled").length,
  };

  const pendingApps = apps.filter((a) =>
    ["submitted", "review", "rejected"].includes(a.status)
  );
  const testApps = apps.filter((a) =>
    ["test-approved", "admit-issued"].includes(a.status)
  );
  const meritApps = apps
    .filter((a) => ["test-taken", "selected", "voucher-issued", "enrolled"].includes(a.status))
    .sort((a, b) => meritScore(b) - meritScore(a));
  const enrollApps = apps.filter((a) =>
    ["selected", "voucher-issued", "enrolled"].includes(a.status)
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Admissions"
        description={`${INSTITUTE.admissionCampaign.title} · Last date: ${INSTITUTE.admissionCampaign.lastDate}`}
      >
        {/* Campaign open/close — controls the public application form */}
        <button
          onClick={() => setCampaignOpen((o) => !o)}
          className={cn(
            "flex items-center gap-2.5 rounded-lg border px-3 py-2 text-sm font-medium transition-colors",
            campaignOpen
              ? "border-success/40 bg-success/5 text-success"
              : "border-border bg-muted text-muted-foreground"
          )}
        >
          <Globe className="h-4 w-4" />
          {campaignOpen ? "Admissions Open" : "Admissions Closed"}
          <span
            className={cn(
              "flex h-5 w-9 items-center rounded-full p-0.5 transition-all",
              campaignOpen ? "justify-end bg-success" : "justify-start bg-muted-foreground/30"
            )}
          >
            <span className="h-4 w-4 rounded-full bg-white shadow" />
          </span>
        </button>
      </PageHeader>

      {!campaignOpen && (
        <div className="rounded-lg border border-warning/40 bg-warning/10 px-4 py-2.5 text-sm text-warning-foreground dark:text-warning">
          The public application form is now hidden on the website. Applicants
          can still track existing applications.
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <StatCard label="Applications" value={counts.total.toString()} icon={UserPlus} intent="primary" />
        <StatCard label="Pending Review" value={counts.pending.toString()} icon={FileCheck} intent="warning" />
        <StatCard label="Entry Test" value={counts.test.toString()} icon={Ticket} intent="info" />
        <StatCard label="Selected" value={counts.selected.toString()} icon={Trophy} intent="success" />
        <StatCard label="Enrolled" value={counts.enrolled.toString()} icon={GraduationCap} intent="success" />
      </div>

      <Tabs defaultValue="applications">
        <TabsList>
          <TabsTrigger value="applications">Applications</TabsTrigger>
          <TabsTrigger value="test">Entry Test</TabsTrigger>
          <TabsTrigger value="merit">Merit List</TabsTrigger>
          <TabsTrigger value="enrollment">Enrollment</TabsTrigger>
        </TabsList>

        {/* ---------- 1. Applications review ---------- */}
        <TabsContent value="applications">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">New & reviewed applications</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>App No</TableHead>
                    <TableHead>Applicant</TableHead>
                    <TableHead>Program</TableHead>
                    <TableHead>Prev. Marks</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingApps.map((a) => {
                    const sm = statusMeta[a.status];
                    return (
                      <TableRow key={a.id}>
                        <TableCell className="font-medium">{a.appNo}</TableCell>
                        <TableCell>
                          <p className="font-medium">{a.name}</p>
                          <p className="text-xs text-muted-foreground">
                            s/o {a.fatherName} · {a.phone}
                          </p>
                        </TableCell>
                        <TableCell className="text-sm">{a.program}</TableCell>
                        <TableCell className="tabular-nums">{a.prevMarks}%</TableCell>
                        <TableCell>
                          <Badge variant={sm.variant}>{sm.label}</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          {a.status === "rejected" ? (
                            <span className="text-xs text-muted-foreground">—</span>
                          ) : (
                            <div className="flex justify-end gap-1.5">
                              <Button
                                size="sm"
                                className="gap-1"
                                onClick={() => setStatus(a.id, "test-approved")}
                              >
                                <Check className="h-3.5 w-3.5" /> Approve for test
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="gap-1 text-destructive hover:text-destructive"
                                onClick={() => setStatus(a.id, "rejected")}
                              >
                                <X className="h-3.5 w-3.5" /> Reject
                              </Button>
                            </div>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                  {pendingApps.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} className="h-24 text-center text-sm text-muted-foreground">
                        No pending applications — check the Entry Test tab.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------- 2. Entry test & admit cards ---------- */}
        <TabsContent value="test" className="space-y-4">
          <Card>
            <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-info/10 text-info">
                <CalendarRange className="h-5 w-5" />
              </span>
              <div className="flex-1">
                <p className="text-sm font-medium">
                  Entry Test — {INSTITUTE.admissionCampaign.entryTest.date},{" "}
                  {INSTITUTE.admissionCampaign.entryTest.time}
                </p>
                <p className="text-xs text-muted-foreground">
                  {INSTITUTE.admissionCampaign.entryTest.venue}
                </p>
              </div>
              <Button
                variant="outline"
                className="gap-2"
                onClick={() =>
                  setApps((prev) =>
                    prev.map((a) =>
                      a.status === "test-approved" ? { ...a, status: "admit-issued" } : a
                    )
                  )
                }
              >
                <Ticket className="h-4 w-4" /> Issue all admit cards
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Approved candidates</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>App No</TableHead>
                    <TableHead>Candidate</TableHead>
                    <TableHead>Program</TableHead>
                    <TableHead>Admit Card</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {testApps.map((a) => (
                    <TableRow key={a.id}>
                      <TableCell className="font-medium">{a.appNo}</TableCell>
                      <TableCell>{a.name}</TableCell>
                      <TableCell className="text-sm">{a.program}</TableCell>
                      <TableCell>
                        <Badge variant={a.status === "admit-issued" ? "success" : "secondary"}>
                          {a.status === "admit-issued" ? "Issued" : "Not issued"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1.5">
                          {a.status === "test-approved" ? (
                            <Button size="sm" className="gap-1" onClick={() => setStatus(a.id, "admit-issued")}>
                              <Ticket className="h-3.5 w-3.5" /> Issue admit card
                            </Button>
                          ) : (
                            <>
                              <Button size="sm" variant="outline" className="gap-1" onClick={() => setPreview(a)}>
                                <Eye className="h-3.5 w-3.5" /> Preview
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="gap-1"
                                onClick={() =>
                                  setStatus(a.id, "test-taken", {
                                    testScore: 60 + ((a.prevMarks * 7) % 35),
                                  })
                                }
                              >
                                <Check className="h-3.5 w-3.5" /> Mark test taken
                              </Button>
                            </>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                  {testApps.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} className="h-24 text-center text-sm text-muted-foreground">
                        No candidates awaiting the entry test.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------- 3. Merit list ---------- */}
        <TabsContent value="merit">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                Merit list — 70% entry test + 30% previous record
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-14">Rank</TableHead>
                    <TableHead>Candidate</TableHead>
                    <TableHead>Program</TableHead>
                    <TableHead>Test</TableHead>
                    <TableHead>Merit</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {meritApps.map((a, i) => {
                    const sm = statusMeta[a.status];
                    return (
                      <TableRow key={a.id}>
                        <TableCell>
                          <span
                            className={cn(
                              "flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold",
                              i === 0
                                ? "bg-warning/20 text-warning"
                                : i < 3
                                  ? "bg-primary/10 text-primary"
                                  : "bg-muted text-muted-foreground"
                            )}
                          >
                            {i + 1}
                          </span>
                        </TableCell>
                        <TableCell>
                          <p className="font-medium">{a.name}</p>
                          <p className="text-xs text-muted-foreground">{a.appNo}</p>
                        </TableCell>
                        <TableCell className="text-sm">{a.program}</TableCell>
                        <TableCell className="tabular-nums">{a.testScore}</TableCell>
                        <TableCell className="font-semibold tabular-nums">{meritScore(a)}</TableCell>
                        <TableCell><Badge variant={sm.variant}>{sm.label}</Badge></TableCell>
                        <TableCell className="text-right">
                          {a.status === "test-taken" ? (
                            <Button size="sm" className="gap-1" onClick={() => setStatus(a.id, "selected")}>
                              <Trophy className="h-3.5 w-3.5" /> Select
                            </Button>
                          ) : (
                            <span className="text-xs text-muted-foreground">—</span>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                  {meritApps.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={7} className="h-24 text-center text-sm text-muted-foreground">
                        Merit list appears after test results are entered.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------- 4. Enrollment ---------- */}
        <TabsContent value="enrollment">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                Fee voucher → payment → enrollment ({formatPKR(INSTITUTE.admissionCampaign.admissionFee)} admission fee)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Candidate</TableHead>
                    <TableHead>Program</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Roll No</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {enrollApps.map((a) => {
                    const sm = statusMeta[a.status];
                    return (
                      <TableRow key={a.id}>
                        <TableCell>
                          <p className="font-medium">{a.name}</p>
                          <p className="text-xs text-muted-foreground">{a.appNo}</p>
                        </TableCell>
                        <TableCell className="text-sm">{a.program}</TableCell>
                        <TableCell><Badge variant={sm.variant}>{sm.label}</Badge></TableCell>
                        <TableCell className="font-medium">{a.rollNo ?? "—"}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1.5">
                            {a.status === "selected" && (
                              <Button size="sm" variant="outline" className="gap-1" onClick={() => setStatus(a.id, "voucher-issued")}>
                                <Wallet className="h-3.5 w-3.5" /> Issue fee voucher
                              </Button>
                            )}
                            {a.status === "voucher-issued" && (
                              <Button
                                size="sm"
                                className="gap-1"
                                onClick={() =>
                                  setStatus(a.id, "enrolled", {
                                    rollNo: `FCM-26-${100 + Number(a.id.replace("ap", ""))}`,
                                  })
                                }
                              >
                                <GraduationCap className="h-3.5 w-3.5" /> Mark paid & enroll
                              </Button>
                            )}
                            {a.status === "enrolled" && (
                              <>
                                <Button size="sm" variant="outline" className="gap-1">
                                  <Printer className="h-3.5 w-3.5" /> Print ID card
                                </Button>
                                <Button size="sm" variant="ghost" className="gap-1 text-muted-foreground">
                                  <Ticket className="h-3.5 w-3.5" /> Resend portal credentials
                                </Button>
                              </>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                  {enrollApps.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} className="h-24 text-center text-sm text-muted-foreground">
                        Selected candidates appear here for fee & enrollment.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
              <p className="mt-3 text-xs text-muted-foreground">
                On enrollment, student & parent portal accounts are created
                automatically and credentials are sent to the guardian's
                WhatsApp. Manage them in Settings → Portal Accounts.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Admit card preview dialog */}
      <Dialog open={!!preview} onOpenChange={(o) => !o && setPreview(null)}>
        <DialogContent className="max-w-2xl">
          <DialogTitle className="sr-only">Admit card preview</DialogTitle>
          {preview && <AdmitCardPreview app={preview} />}
          <div className="flex justify-end gap-2">
            <Button variant="outline" className="gap-1.5">
              <Printer className="h-4 w-4" /> Print
            </Button>
            <Button onClick={() => setPreview(null)}>Done</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
