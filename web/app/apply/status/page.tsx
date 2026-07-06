"use client";

import * as React from "react";
import {
  Search,
  Check,
  X,
  Download,
  Wallet,
  Loader2,
  FileQuestion,
  CircleCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  AdmitCardPreview,
  EnrollmentCardPreview,
} from "@/components/cards/card-previews";
import { cn, formatPKR } from "@/lib/utils";
import { INSTITUTE } from "@/lib/institute";
import {
  getApplication,
  statusMeta,
  statusStep,
  meritScore,
  type AdmissionApplication,
} from "@/lib/mock-admissions";

const stepLabels = ["Application", "Entry Test", "Result", "Fee & Selection", "Enrolled"];

// Handy demo numbers covering different stages
const demoNos = ["APP-26-0007", "APP-26-0004", "APP-26-0003", "APP-26-0002", "APP-26-0001"];

export default function ApplicationStatusPage() {
  const [query, setQuery] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [app, setApp] = React.useState<AdmissionApplication | null>(null);
  const [notFound, setNotFound] = React.useState(false);
  const [paid, setPaid] = React.useState(false);

  const search = (no?: string) => {
    const target = no ?? query;
    if (!target.trim()) return;
    setLoading(true);
    setNotFound(false);
    setApp(null);
    setPaid(false);
    setTimeout(() => {
      const found = getApplication(target);
      setLoading(false);
      if (found) {
        setApp(found);
        setQuery(found.appNo);
      } else {
        setNotFound(true);
      }
    }, 600);
  };

  const current = app ? statusStep(app.status) : 0;
  const rejected = app?.status === "rejected";
  const effectiveStatus = app && paid && app.status === "voucher-issued" ? "enrolled" : app?.status;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center">
        <h1 className="text-2xl font-semibold">Track your application</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Enter your application number to see status, admit card, and fee details.
        </p>
      </div>

      <Card>
        <CardContent className="space-y-3 p-5">
          <div className="flex gap-2">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. APP-26-0004"
              className="h-11 text-base"
              onKeyDown={(e) => e.key === "Enter" && search()}
            />
            <Button size="lg" onClick={() => search()} disabled={loading} className="gap-2">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
              Track
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
            Try a demo:
            {demoNos.map((n) => (
              <button
                key={n}
                onClick={() => search(n)}
                className="rounded-full border bg-muted/40 px-2.5 py-1 font-medium transition-colors hover:border-primary/40 hover:text-foreground"
              >
                {n}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {notFound && (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
            <FileQuestion className="h-10 w-10 text-muted-foreground/50" />
            <p className="font-medium">No application found</p>
            <p className="text-sm text-muted-foreground">
              Check the application number and try again, or contact the admissions office.
            </p>
          </CardContent>
        </Card>
      )}

      {app && (
        <div className="space-y-5">
          {/* summary */}
          <Card>
            <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-lg font-semibold">{app.name}</p>
                  <Badge variant={statusMeta[effectiveStatus ?? app.status].variant}>
                    {statusMeta[effectiveStatus ?? app.status].label}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {app.appNo} · {app.program} · Applied {app.appliedOn}
                </p>
              </div>
              {app.testScore != null && !rejected && (
                <div className="flex gap-6 text-center">
                  <div>
                    <p className="text-xl font-bold tabular-nums">{app.testScore}</p>
                    <p className="text-xs text-muted-foreground">Test score</p>
                  </div>
                  <div>
                    <p className="text-xl font-bold tabular-nums text-primary">{meritScore(app)}</p>
                    <p className="text-xs text-muted-foreground">Merit score</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* stepper */}
          {!rejected ? (
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  {stepLabels.map((label, i) => {
                    const done = i < current || (paid && i <= 4) || (i === current && app.status === "enrolled");
                    const active = i === current && app.status !== "enrolled" && !paid;
                    return (
                      <React.Fragment key={label}>
                        <div className="flex flex-col items-center gap-1.5">
                          <span
                            className={cn(
                              "flex h-9 w-9 items-center justify-center rounded-full border-2 text-xs font-semibold transition-colors",
                              done
                                ? "border-success bg-success text-white"
                                : active
                                  ? "border-primary bg-primary text-white"
                                  : "border-border bg-card text-muted-foreground"
                            )}
                          >
                            {done ? <Check className="h-4 w-4" /> : i + 1}
                          </span>
                          <span
                            className={cn(
                              "text-center text-[10px] font-medium sm:text-[11px]",
                              active || done ? "text-foreground" : "text-muted-foreground"
                            )}
                          >
                            {label}
                          </span>
                        </div>
                        {i < stepLabels.length - 1 && (
                          <div className={cn("mx-1 mb-5 h-0.5 flex-1 rounded", i < current || paid ? "bg-success" : "bg-border")} />
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-destructive/30 bg-destructive/5">
              <CardContent className="flex items-center gap-3 p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
                  <X className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-medium">Application not accepted</p>
                  <p className="text-sm text-muted-foreground">
                    Unfortunately your application could not be accepted this session.
                    You may reapply next session.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* stage actions */}
          {["admit-issued", "test-taken", "selected", "voucher-issued", "enrolled"].includes(app.status) && !rejected && (
            <div className="space-y-3">
              <p className="text-sm font-semibold">Your entry test admit card</p>
              <AdmitCardPreview app={app} />
              <Button className="gap-2">
                <Download className="h-4 w-4" /> Download admit card (PDF)
              </Button>
            </div>
          )}

          {app.status === "voucher-issued" && !paid && (
            <Card className="border-warning/40 bg-warning/5">
              <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-warning/15 text-warning">
                    <Wallet className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-medium">
                      Congratulations! Pay {formatPKR(INSTITUTE.admissionCampaign.admissionFee)} to confirm your seat
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Deadline: 30 Jul 2026 · Pay online or by bank voucher
                    </p>
                  </div>
                </div>
                <Button onClick={() => setPaid(true)} className="gap-2">
                  <Wallet className="h-4 w-4" /> Pay online
                </Button>
              </CardContent>
            </Card>
          )}

          {(app.status === "enrolled" || paid) && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-success">
                <CircleCheck className="h-5 w-5" />
                <p className="text-sm font-semibold">
                  {paid ? "Payment received — you are enrolled!" : "You are enrolled!"}
                </p>
              </div>
              <EnrollmentCardPreview
                app={{ ...app, rollNo: app.rollNo ?? "FCM-26-113" }}
              />
              <Button className="gap-2">
                <Download className="h-4 w-4" /> Download enrollment card (PDF)
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
