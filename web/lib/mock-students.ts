import type { Mode } from "./types";

export type StudentStatus = "active" | "inactive" | "alumni";
export type FeeStatus = "paid" | "partial" | "overdue";

export interface Student {
  id: string;
  rollNo: string;
  name: string;
  gender: "Male" | "Female";
  mode: Mode;
  group: string; // batch (coaching) or class+section (school)
  branch: string;
  phone: string;
  guardian: string;
  status: StudentStatus;
  feeStatus: FeeStatus;
  feeBalance: number;
  attendance: number;
  avgScore: number;
  joinedAt: string;
}

const firstNames = [
  "Ahmed", "Ayesha", "Bilal", "Fatima", "Hassan", "Hira", "Usman", "Zainab",
  "Ali", "Sana", "Hamza", "Mariam", "Saad", "Noor", "Omar", "Iqra",
  "Talha", "Areeba", "Zain", "Maryam", "Fahad", "Laiba", "Daniyal", "Aiman",
];
const lastNames = [
  "Khan", "Raza", "Malik", "Tariq", "Sheikh", "Butt", "Chaudhry", "Qureshi",
  "Ahmed", "Hussain", "Iqbal", "Farooq",
];

const coachingGroups = [
  "MDCAT Premium — Evening",
  "ECAT Crash Course",
  "Physics Evening Batch",
  "Chemistry Weekend",
  "Pre-Med Foundation",
];
const schoolGroups = [
  "Grade 9 — A",
  "Grade 10 — B",
  "FSc Pre-Med Y1",
  "Grade 8 — A",
  "FSc Pre-Eng Y2",
];
const coachingBranches = ["Gulberg Academy", "Johar Town", "Saddar MDCAT Center"];
const schoolBranches = ["DHA Phase 5 Campus", "Bahria Town Campus"];

function pick<T>(arr: T[], i: number): T {
  return arr[i % arr.length];
}

function buildStudents(mode: Mode, count: number, offset: number): Student[] {
  const groups = mode === "coaching" ? coachingGroups : schoolGroups;
  const branches = mode === "coaching" ? coachingBranches : schoolBranches;
  const statuses: StudentStatus[] = ["active", "active", "active", "active", "inactive", "alumni"];
  const feeStatuses: FeeStatus[] = ["paid", "paid", "partial", "overdue", "paid", "partial"];

  return Array.from({ length: count }).map((_, n) => {
    const i = n + offset;
    const first = pick(firstNames, i * 3);
    const last = pick(lastNames, i * 5);
    const feeStatus = pick(feeStatuses, i);
    return {
      id: `${mode}-stu-${i + 1}`,
      rollNo: `${mode === "coaching" ? "C" : "S"}-${(1000 + i).toString()}`,
      name: `${first} ${last}`,
      gender: i % 3 === 0 ? "Female" : "Male",
      mode,
      group: pick(groups, i),
      branch: pick(branches, i),
      phone: `+92 3${(10 + (i % 40)).toString()} ${(1000000 + i * 137).toString().slice(0, 7)}`,
      guardian: `${pick(lastNames, i * 2)} (Father)`,
      status: pick(statuses, i),
      feeStatus,
      feeBalance: feeStatus === "paid" ? 0 : feeStatus === "partial" ? 8000 + (i % 5) * 2000 : 18000 + (i % 6) * 3000,
      attendance: 72 + ((i * 7) % 27),
      avgScore: 55 + ((i * 11) % 43),
      joinedAt: `${["Jan", "Feb", "Mar", "Apr", "May", "Jun"][i % 6]} 2026`,
    };
  });
}

export const coachingStudents = buildStudents("coaching", 28, 0);
export const schoolStudents = buildStudents("school", 26, 100);

export function getStudents(mode: Mode): Student[] {
  return mode === "coaching" ? coachingStudents : schoolStudents;
}

export function getStudentById(id: string): Student | undefined {
  return [...coachingStudents, ...schoolStudents].find((s) => s.id === id);
}
