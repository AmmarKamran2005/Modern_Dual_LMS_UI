"use client";

import * as React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Loader2,
  User,
  Users,
  BookOpen,
  ClipboardCheck,
  PartyPopper,
  Copy,
  Upload,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { INSTITUTE } from "@/lib/institute";

const schema = z.object({
  program: z.string().min(1, "Select a program"),
  name: z.string().min(3, "Enter full name"),
  bForm: z.string().min(13, "Enter valid B-Form / CNIC"),
  dob: z.string().min(1, "Required"),
  gender: z.string().min(1, "Required"),
  fatherName: z.string().min(3, "Enter father / guardian name"),
  fatherCnic: z.string().min(13, "Enter valid CNIC"),
  phone: z.string().min(10, "Enter valid phone"),
  address: z.string().min(5, "Enter address"),
  prevSchool: z.string().min(2, "Required"),
  prevClass: z.string().min(1, "Required"),
  prevMarks: z.string().min(1, "Required"),
});

type FormValues = z.infer<typeof schema>;

const steps = [
  { id: 0, title: "Program", icon: BookOpen, fields: ["program"] as const },
  { id: 1, title: "Student", icon: User, fields: ["name", "bForm", "dob", "gender"] as const },
  { id: 2, title: "Guardian", icon: Users, fields: ["fatherName", "fatherCnic", "phone", "address"] as const },
  { id: 3, title: "Academics", icon: ClipboardCheck, fields: ["prevSchool", "prevClass", "prevMarks"] as const },
];

export default function ApplyPage() {
  const [step, setStep] = React.useState(0);
  const [loading, setLoading] = React.useState(false);
  const [appNo, setAppNo] = React.useState<string | null>(null);

  const {
    register,
    trigger,
    getValues,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: { program: "", gender: "" },
  });

  const program = watch("program");
  const gender = watch("gender");

  const next = async () => {
    const valid = await trigger(steps[step].fields as unknown as (keyof FormValues)[]);
    if (!valid) return;
    if (step < steps.length - 1) {
      setStep((s) => s + 1);
    } else {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setAppNo("APP-26-0013");
      }, 1100);
    }
  };

  /* ---------- success ---------- */
  if (appNo) {
    return (
      <div className="mx-auto max-w-lg space-y-6 text-center animate-fade-in">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-success/10">
          <PartyPopper className="h-8 w-8 text-success" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold">Application submitted!</h1>
          <p className="text-sm text-muted-foreground">
            Save your application number — you'll need it to track status and
            download your admit card.
          </p>
        </div>
        <div className="flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-primary/40 bg-primary/5 px-6 py-4">
          <p className="text-2xl font-bold tracking-wide text-primary">{appNo}</p>
          <Button variant="ghost" size="icon-sm" aria-label="Copy">
            <Copy className="h-4 w-4" />
          </Button>
        </div>
        <div className="space-y-2 rounded-lg bg-muted/50 p-4 text-left text-sm text-muted-foreground">
          <p className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-success" /> A confirmation has been sent to your WhatsApp number.</p>
          <p className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-success" /> Your application will be reviewed within 3 working days.</p>
          <p className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-success" /> Admit card will be available online once approved.</p>
        </div>
        <div className="flex justify-center gap-3">
          <Button asChild>
            <Link href="/apply/status">Track application</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/">Back to website</Link>
          </Button>
        </div>
      </div>
    );
  }

  /* ---------- wizard ---------- */
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center">
        <h1 className="text-2xl font-semibold">Admission Application</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {INSTITUTE.admissionCampaign.title} · Last date {INSTITUTE.admissionCampaign.lastDate}
        </p>
      </div>

      {/* stepper */}
      <div className="mx-auto flex max-w-md items-center">
        {steps.map((s, i) => {
          const Icon = s.icon;
          const done = i < step;
          const active = i === step;
          return (
            <React.Fragment key={s.id}>
              <div className="flex flex-col items-center gap-1">
                <span
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full border-2 transition-colors",
                    done
                      ? "border-success bg-success text-white"
                      : active
                        ? "border-primary bg-primary text-white"
                        : "border-border bg-card text-muted-foreground"
                  )}
                >
                  {done ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                </span>
                <span className={cn("text-[11px] font-medium", active ? "text-foreground" : "text-muted-foreground")}>
                  {s.title}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className={cn("mx-1 mb-5 h-0.5 flex-1 rounded", i < step ? "bg-success" : "bg-border")} />
              )}
            </React.Fragment>
          );
        })}
      </div>

      <Card>
        <CardContent className="p-6 sm:p-8">
          {/* Step 0 — program */}
          {step === 0 && (
            <div className="space-y-3">
              <Label>Which program are you applying for?</Label>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {INSTITUTE.admissionCampaign.programs.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setValue("program", p, { shouldValidate: true })}
                    className={cn(
                      "flex items-center justify-between rounded-xl border p-4 text-left text-sm font-medium transition-all",
                      program === p
                        ? "border-primary bg-primary/5 text-primary shadow-sm"
                        : "border-input hover:border-primary/40"
                    )}
                  >
                    {p}
                    {program === p && <Check className="h-4 w-4" />}
                  </button>
                ))}
              </div>
              {errors.program && <p className="text-xs text-destructive">{errors.program.message}</p>}
            </div>
          )}

          {/* Step 1 — student */}
          {step === 1 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="name">Student full name</Label>
                <Input id="name" placeholder="As per B-Form" {...register("name")} />
                {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="bForm">B-Form / CNIC number</Label>
                <Input id="bForm" placeholder="42101-1234567-1" {...register("bForm")} />
                {errors.bForm && <p className="text-xs text-destructive">{errors.bForm.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="dob">Date of birth</Label>
                <Input id="dob" type="date" {...register("dob")} />
                {errors.dob && <p className="text-xs text-destructive">{errors.dob.message}</p>}
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label>Gender</Label>
                <div className="flex gap-2">
                  {["Male", "Female"].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setValue("gender", g, { shouldValidate: true })}
                      className={cn(
                        "rounded-lg border px-5 py-2 text-sm font-medium transition-colors",
                        gender === g
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-input text-muted-foreground hover:border-primary/40"
                      )}
                    >
                      {g}
                    </button>
                  ))}
                </div>
                {errors.gender && <p className="text-xs text-destructive">{errors.gender.message}</p>}
              </div>
            </div>
          )}

          {/* Step 2 — guardian */}
          {step === 2 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="fatherName">Father / guardian name</Label>
                <Input id="fatherName" {...register("fatherName")} />
                {errors.fatherName && <p className="text-xs text-destructive">{errors.fatherName.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="fatherCnic">Father / guardian CNIC</Label>
                <Input id="fatherCnic" placeholder="42101-1234567-1" {...register("fatherCnic")} />
                {errors.fatherCnic && <p className="text-xs text-destructive">{errors.fatherCnic.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">WhatsApp / phone number</Label>
                <Input id="phone" placeholder="+92 3XX XXXXXXX" {...register("phone")} />
                {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
                <p className="text-xs text-muted-foreground">All admission updates are sent to this number.</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Home address</Label>
                <Input id="address" {...register("address")} />
                {errors.address && <p className="text-xs text-destructive">{errors.address.message}</p>}
              </div>
            </div>
          )}

          {/* Step 3 — academics + docs */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="prevSchool">Previous school</Label>
                  <Input id="prevSchool" {...register("prevSchool")} />
                  {errors.prevSchool && <p className="text-xs text-destructive">{errors.prevSchool.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="prevClass">Last class passed</Label>
                  <Input id="prevClass" placeholder="Grade 8" {...register("prevClass")} />
                  {errors.prevClass && <p className="text-xs text-destructive">{errors.prevClass.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="prevMarks">Marks / grade (%)</Label>
                  <Input id="prevMarks" type="number" placeholder="85" {...register("prevMarks")} />
                  {errors.prevMarks && <p className="text-xs text-destructive">{errors.prevMarks.message}</p>}
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {["Student photo", "Previous result card"].map((doc) => (
                  <button
                    key={doc}
                    type="button"
                    className="flex items-center gap-3 rounded-xl border-2 border-dashed p-4 text-left transition-colors hover:border-primary/40"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                      <Upload className="h-4 w-4" />
                    </span>
                    <span>
                      <p className="text-sm font-medium">{doc}</p>
                      <p className="text-xs text-muted-foreground">JPG / PDF, max 2 MB</p>
                    </span>
                  </button>
                ))}
              </div>
              <div className="rounded-lg bg-muted/50 p-4 text-sm">
                <p className="font-medium">Review</p>
                <p className="mt-1 text-muted-foreground">
                  {getValues("name") || "—"} · {program || "—"} · Guardian:{" "}
                  {getValues("fatherName") || "—"} · {getValues("phone") || "—"}
                </p>
              </div>
            </div>
          )}

          {/* nav */}
          <div className="mt-8 flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="gap-1"
            >
              <ChevronLeft className="h-4 w-4" /> Back
            </Button>
            <Button onClick={next} disabled={loading} className="gap-1">
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              {step === steps.length - 1
                ? loading ? "Submitting…" : "Submit application"
                : "Continue"}
              {step < steps.length - 1 && <ChevronRight className="h-4 w-4" />}
            </Button>
          </div>
        </CardContent>
      </Card>

      <p className="text-center text-xs text-muted-foreground">
        Already applied?{" "}
        <Link href="/apply/status" className="font-medium text-primary hover:underline">
          Track your application
        </Link>
      </p>
    </div>
  );
}
