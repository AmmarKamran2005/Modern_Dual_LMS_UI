"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Loader2,
  PartyPopper,
  Building2,
  CalendarRange,
  GraduationCap,
  BookOpen,
  Wallet,
  MessageSquare,
  Users,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { Mode } from "@/lib/types";

interface Step {
  id: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  fields: { name: string; label: string; placeholder: string; half?: boolean }[];
}

const orgStep: Step = {
  id: "org",
  title: "Organization basics",
  subtitle: "Tell us about your education business.",
  icon: Building2,
  fields: [
    { name: "org", label: "Organization name", placeholder: "Falcon Education Network" },
    { name: "city", label: "City", placeholder: "Lahore", half: true },
    { name: "currency", label: "Currency", placeholder: "PKR (₨)", half: true },
  ],
};

const coachingSteps: Step[] = [
  orgStep,
  {
    id: "branch",
    title: "Create your first branch",
    subtitle: "Branches are physical locations of your academy.",
    icon: Building2,
    fields: [
      { name: "branch", label: "Branch name", placeholder: "Gulberg Campus" },
      { name: "shift", label: "Shifts", placeholder: "Morning, Evening", half: true },
      { name: "days", label: "Working days", placeholder: "Mon–Sat", half: true },
    ],
  },
  {
    id: "subjects",
    title: "Subjects & teachers",
    subtitle: "What do you teach and who teaches it?",
    icon: BookOpen,
    fields: [
      { name: "subjects", label: "Subjects", placeholder: "Physics, Chemistry, Biology, Maths" },
      { name: "teacher", label: "First teacher", placeholder: "Dr. Naveed Akhtar" },
    ],
  },
  {
    id: "batch",
    title: "Create your first batch",
    subtitle: "Batches are your core unit — subject × teacher × timing.",
    icon: GraduationCap,
    fields: [
      { name: "batch", label: "Batch name", placeholder: "MDCAT Premium — Evening" },
      { name: "timing", label: "Timing", placeholder: "5:00–8:00 PM", half: true },
      { name: "capacity", label: "Capacity", placeholder: "60", half: true },
    ],
  },
  {
    id: "fees",
    title: "Fee structure",
    subtitle: "Set up how you collect fees.",
    icon: Wallet,
    fields: [
      { name: "fee", label: "Monthly fee (₨)", placeholder: "12,000", half: true },
      { name: "due", label: "Due day", placeholder: "5th", half: true },
    ],
  },
  {
    id: "comms",
    title: "Communication",
    subtitle: "Connect WhatsApp to automate alerts & reminders.",
    icon: MessageSquare,
    fields: [{ name: "whatsapp", label: "WhatsApp business number", placeholder: "+92 300 1234567" }],
  },
];

const schoolSteps: Step[] = [
  orgStep,
  {
    id: "campus",
    title: "Create your first campus",
    subtitle: "Campuses are physical locations of your school.",
    icon: Building2,
    fields: [
      { name: "campus", label: "Campus name", placeholder: "DHA Phase 5 Campus" },
      { name: "principal", label: "Principal", placeholder: "Mrs. Sara Khan", half: true },
      { name: "contact", label: "Contact", placeholder: "+92 42 1234567", half: true },
    ],
  },
  {
    id: "session",
    title: "Academic session",
    subtitle: "Define your session and terms.",
    icon: CalendarRange,
    fields: [
      { name: "session", label: "Session name", placeholder: "2025–2026" },
      { name: "terms", label: "Terms", placeholder: "Term 1, Term 2, Term 3", half: true },
      { name: "start", label: "Start date", placeholder: "Aug 2025", half: true },
    ],
  },
  {
    id: "classes",
    title: "Classes & sections",
    subtitle: "Set up your grades and sections.",
    icon: GraduationCap,
    fields: [
      { name: "classes", label: "Classes", placeholder: "Grade 9, Grade 10, FSc-I" },
      { name: "sections", label: "Sections per class", placeholder: "A, B, C" },
    ],
  },
  {
    id: "fees",
    title: "Fee heads",
    subtitle: "Tuition, admission, exam, transport.",
    icon: Wallet,
    fields: [
      { name: "tuition", label: "Tuition fee (₨)", placeholder: "8,000", half: true },
      { name: "admission", label: "Admission fee (₨)", placeholder: "15,000", half: true },
    ],
  },
  {
    id: "comms",
    title: "Communication",
    subtitle: "Connect WhatsApp for parent alerts.",
    icon: MessageSquare,
    fields: [{ name: "whatsapp", label: "WhatsApp business number", placeholder: "+92 300 1234567" }],
  },
];

export function OnboardingWizard() {
  const router = useRouter();
  const [mode, setMode] = React.useState<Mode>("coaching");
  const [current, setCurrent] = React.useState(0);
  const [finishing, setFinishing] = React.useState(false);
  const [done, setDone] = React.useState(false);

  React.useEffect(() => {
    const stored = window.localStorage.getItem("edusphere:mode") as Mode | null;
    if (stored === "school" || stored === "coaching") setMode(stored);
  }, []);

  const steps = mode === "coaching" ? coachingSteps : schoolSteps;
  const step = steps[current];
  const Icon = step.icon;
  const progress = Math.round(((current + 1) / steps.length) * 100);
  const isLast = current === steps.length - 1;

  const next = () => {
    if (isLast) {
      setFinishing(true);
      setTimeout(() => {
        setFinishing(false);
        setDone(true);
      }, 1000);
      return;
    }
    setCurrent((c) => c + 1);
  };

  if (done) {
    return (
      <div className="mx-auto max-w-md space-y-6 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-violet-500 text-white shadow-lg">
          <PartyPopper className="h-8 w-8" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">
            You're all set! 🎉
          </h1>
          <p className="text-sm text-muted-foreground">
            Your{" "}
            <span className="font-medium text-foreground">
              {mode === "coaching" ? "Coaching" : "School"}
            </span>{" "}
            workspace is ready. Let's add your first student.
          </p>
        </div>
        <Button className="w-full" onClick={() => router.push("/dashboard")}>
          Go to Dashboard
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-[260px_1fr]">
      {/* Step rail */}
      <div className="space-y-1">
        <div className="mb-4">
          <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
            <span>Setup progress</span>
            <span className="font-medium text-foreground">{progress}%</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        {steps.map((s, i) => {
          const SIcon = s.icon;
          const isComplete = i < current;
          const isActive = i === current;
          return (
            <div
              key={s.id}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                isActive && "bg-primary/5"
              )}
            >
              <span
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-medium",
                  isComplete
                    ? "bg-success text-white"
                    : isActive
                      ? "bg-primary text-white"
                      : "bg-muted text-muted-foreground"
                )}
              >
                {isComplete ? <Check className="h-4 w-4" /> : <SIcon className="h-3.5 w-3.5" />}
              </span>
              <span
                className={cn(
                  "font-medium",
                  isActive ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {s.title}
              </span>
            </div>
          );
        })}
      </div>

      {/* Form panel */}
      <div className="rounded-xl border bg-card p-6 shadow-sm sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Icon className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-semibold">{step.title}</h2>
            <p className="text-sm text-muted-foreground">{step.subtitle}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {step.fields.map((f) => (
            <div
              key={f.name}
              className={cn("space-y-2", f.half ? "col-span-1" : "col-span-2")}
            >
              <Label htmlFor={f.name}>{f.label}</Label>
              <Input id={f.name} placeholder={f.placeholder} />
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => setCurrent((c) => Math.max(0, c - 1))}
            disabled={current === 0}
            className="gap-1"
          >
            <ChevronLeft className="h-4 w-4" /> Back
          </Button>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={() => router.push("/dashboard")}
            >
              Skip for now
            </Button>
            <Button onClick={next} disabled={finishing} className="gap-1">
              {finishing && <Loader2 className="h-4 w-4 animate-spin" />}
              {isLast ? "Finish setup" : "Continue"}
              {!isLast && !finishing && <ChevronRight className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
