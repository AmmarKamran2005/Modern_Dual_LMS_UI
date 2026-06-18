import type { Mode } from "./types";

export type LeadStage = "new" | "contacted" | "visited" | "demo" | "negotiation" | "won";

export interface Lead {
  id: string;
  name: string;
  phone: string;
  program: string;
  source: string;
  stage: LeadStage;
  owner: string;
  value: number;
  daysInStage: number;
  score: number;
}

export const stageMeta: { id: LeadStage; label: string; accent: string }[] = [
  { id: "new", label: "New", accent: "bg-slate-400" },
  { id: "contacted", label: "Contacted", accent: "bg-info" },
  { id: "visited", label: "Visited", accent: "bg-violet-500" },
  { id: "demo", label: "Demo Class", accent: "bg-warning" },
  { id: "negotiation", label: "Negotiation", accent: "bg-primary" },
  { id: "won", label: "Won", accent: "bg-success" },
];

const sources = ["Walk-in", "Facebook", "Referral", "WhatsApp", "Instagram"];
const owners = ["Sana", "Hira", "Imran", "Ali"];

const coachingPrograms = ["MDCAT Premium", "ECAT Crash Course", "Physics Evening", "Pre-Med Foundation"];
const schoolPrograms = ["Grade 9 Admission", "Grade 10 Admission", "FSc Pre-Medical", "Grade 8 Admission"];

function pick<T>(a: T[], i: number) {
  return a[i % a.length];
}

export function getLeads(mode: Mode): Lead[] {
  const programs = mode === "coaching" ? coachingPrograms : schoolPrograms;
  const names = [
    "Ahmed Khan", "Sara Malik", "Bilal Tariq", "Ayesha Noor", "Hamza Sheikh",
    "Fatima Raza", "Usman Ali", "Zara Iqbal", "Saad Butt", "Mariam Qureshi",
    "Daniyal Hassan", "Iqra Farooq", "Talha Mehmood", "Noor Fatima", "Omar Sheikh",
    "Hina Ali", "Zain Ahmed", "Areeba Khan",
  ];
  const stages: LeadStage[] = ["new", "new", "contacted", "contacted", "visited", "demo", "demo", "negotiation", "won"];

  return names.map((name, i) => ({
    id: `lead-${mode}-${i + 1}`,
    name,
    phone: `+92 3${(10 + (i % 40))} ${(3000000 + i * 173).toString().slice(0, 7)}`,
    program: pick(programs, i),
    source: pick(sources, i),
    stage: pick(stages, i),
    owner: pick(owners, i),
    value: (mode === "coaching" ? 18000 : 9000) + (i % 5) * 2000,
    daysInStage: (i % 9) + 1,
    score: 40 + ((i * 13) % 60),
  }));
}
