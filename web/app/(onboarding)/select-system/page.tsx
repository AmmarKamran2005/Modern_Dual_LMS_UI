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
  Bus,
  ClipboardList,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { mockUser } from "@/lib/mock-data";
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
    mode: "coaching",
    title: "Coaching / Academy",
    subtitle: "Batch-centric — admissions CRM, mock tests, multi-branch",
    icon: GraduationCap,
    gradient: "from-primary to-violet-500",
    features: [
      { icon: Users, label: "Batches & enrollments" },
      { icon: ClipboardList, label: "Mock & entry tests" },
      { icon: CalendarCheck, label: "Attendance & fees" },
    ],
  },
  {
    mode: "school",
    title: "School / College",
    subtitle: "Class & section based — result cards, timetable, campuses",
    icon: School,
    gradient: "from-info to-cyan-500",
    features: [
      { icon: Building2, label: "Classes & sections" },
      { icon: FileText, label: "Exams & result cards" },
      { icon: Bus, label: "Transport & library" },
    ],
  },
];

export default function SelectSystemPage() {
  const router = useRouter();

  const choose = (mode: Mode) => {
    window.localStorage.setItem("edusphere:mode", mode);
    router.push(`/onboarding?mode=${mode}`);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-8 text-center">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          Welcome back, {mockUser.name.split(" ")[0]}
        </h1>
        <p className="text-muted-foreground">
          Which system would you like to work in today? You can switch anytime
          from the top bar.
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
                Enter workspace
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Card>
          );
        })}
      </div>

      <button
        onClick={() => router.push("/dashboard")}
        className="text-sm text-muted-foreground hover:text-foreground hover:underline"
      >
        Skip — take me to the dashboard
      </button>
    </div>
  );
}
