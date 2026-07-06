"use client";

import { useRouter } from "next/navigation";
import {
  GraduationCap,
  School,
  ArrowRight,
  Users,
  CalendarCheck,
  FileText,
  Building2,
  ClipboardList,
  Info,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import type { Mode } from "@/lib/types";

const systems: {
  mode: Mode;
  title: string;
  subtitle: string;
  icon: typeof GraduationCap;
  gradient: string;
  features: { icon: typeof Users; label: string }[];
}[] = [
  {
    mode: "school",
    title: "School / College",
    subtitle: "Classes & sections, result cards, timetable, transport",
    icon: School,
    gradient: "from-info to-cyan-500",
    features: [
      { icon: Building2, label: "Classes & sections" },
      { icon: FileText, label: "Exams & result cards" },
      { icon: CalendarCheck, label: "Attendance & timetable" },
    ],
  },
  {
    mode: "coaching",
    title: "Coaching Academy",
    subtitle: "Batches, entry-test prep, mock exams",
    icon: GraduationCap,
    gradient: "from-primary to-violet-500",
    features: [
      { icon: Users, label: "Batches & enrollments" },
      { icon: ClipboardList, label: "Mock & entry tests" },
      { icon: CalendarCheck, label: "Attendance & fees" },
    ],
  },
];

export default function SetupSystemPage() {
  const router = useRouter();

  const choose = (mode: Mode) => {
    window.localStorage.setItem("edusphere:mode", mode);
    window.localStorage.setItem("edusphere:setup", "1");
    router.push(`/onboarding?mode=${mode}`);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-8 text-center">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          One-time setup · Step 1 of 2
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">
          What does your institute run?
        </h1>
        <p className="text-muted-foreground">
          Your system is configured for one institute. Pick the model that
          matches how you operate.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {systems.map((s) => {
          const Icon = s.icon;
          return (
            <Card
              key={s.mode}
              onClick={() => choose(s.mode)}
              className="group cursor-pointer p-6 text-left transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
            >
              <div
                className={`mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${s.gradient} text-white shadow-md`}
              >
                <Icon className="h-7 w-7" />
              </div>
              <h2 className="text-lg font-semibold">{s.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{s.subtitle}</p>

              <ul className="mt-4 space-y-2">
                {s.features.map((f) => {
                  const FIcon = f.icon;
                  return (
                    <li
                      key={f.label}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <FIcon className="h-4 w-4 text-primary" />
                      {f.label}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 flex items-center gap-1.5 text-sm font-medium text-primary">
                Set up this system
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Card>
          );
        })}
      </div>

      <p className="mx-auto flex max-w-md items-start gap-2 text-left text-xs text-muted-foreground">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        This choice is institute-specific and applies to your whole system. It
        can only be changed later from Settings by the owner.
      </p>
    </div>
  );
}
