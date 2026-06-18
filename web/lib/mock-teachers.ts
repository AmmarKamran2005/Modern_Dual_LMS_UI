import type { Mode } from "./types";

export type TeacherStatus = "active" | "on-leave" | "inactive";

export interface Teacher {
  id: string;
  empNo: string;
  name: string;
  email: string;
  phone: string;
  subjects: string[];
  branch: string;
  mode: Mode;
  groups: number; // batches or classes assigned
  students: number;
  avgResult: number; // % avg of their students
  attendanceReliability: number; // % on-time marking
  rating: number; // 1-5
  status: TeacherStatus;
  type: "Full-time" | "Visiting" | "Per-session";
  joinedAt: string;
  salary: number;
}

const names = [
  "Dr. Naveed Akhtar", "Prof. Saima Riaz", "Ahmed Hassan", "Faiza Malik",
  "Dr. Imran Shah", "Nadia Khan", "Usman Ghani", "Rabia Aslam",
  "Tariq Mehmood", "Sana Yousaf", "Dr. Kashif Ali", "Hina Farooq",
  "Bilal Saeed", "Ayesha Tariq", "Zubair Ahmed", "Maria Iqbal",
];
const subjectPool = [
  ["Physics"], ["Chemistry"], ["Biology"], ["Mathematics"],
  ["English"], ["Physics", "Maths"], ["Chemistry", "Biology"],
  ["Computer Science"], ["Urdu"], ["Pakistan Studies"],
];
const coachingBranches = ["Gulberg Academy", "Johar Town", "Saddar MDCAT Center"];
const schoolBranches = ["DHA Phase 5 Campus", "Bahria Town Campus"];

function pick<T>(arr: T[], i: number): T {
  return arr[i % arr.length];
}

function build(mode: Mode, count: number, offset: number): Teacher[] {
  const branches = mode === "coaching" ? coachingBranches : schoolBranches;
  const statuses: TeacherStatus[] = ["active", "active", "active", "on-leave", "active", "inactive"];
  const types: Teacher["type"][] = ["Full-time", "Full-time", "Visiting", "Per-session"];

  return Array.from({ length: count }).map((_, n) => {
    const i = n + offset;
    const name = pick(names, i);
    return {
      id: `${mode}-tch-${i + 1}`,
      empNo: `${mode === "coaching" ? "T" : "F"}-${(200 + i).toString()}`,
      name,
      email: `${name.split(" ").slice(-1)[0].toLowerCase()}@edusphere.pk`,
      phone: `+92 30${(i % 9).toString()} ${(2000000 + i * 211).toString().slice(0, 7)}`,
      subjects: pick(subjectPool, i),
      branch: pick(branches, i),
      mode,
      groups: 2 + (i % 5),
      students: 60 + ((i * 37) % 240),
      avgResult: 62 + ((i * 9) % 33),
      attendanceReliability: 80 + ((i * 5) % 20),
      rating: Number((3.6 + ((i * 7) % 14) / 10).toFixed(1)),
      status: pick(statuses, i),
      type: pick(types, i),
      joinedAt: `${["2021", "2022", "2023", "2024"][i % 4]}`,
      salary: 60000 + (i % 8) * 15000,
    };
  });
}

export const coachingTeachers = build("coaching", 14, 0);
export const schoolTeachers = build("school", 16, 50);

export function getTeachers(mode: Mode): Teacher[] {
  return mode === "coaching" ? coachingTeachers : schoolTeachers;
}

export function getTeacherById(id: string): Teacher | undefined {
  return [...coachingTeachers, ...schoolTeachers].find((t) => t.id === id);
}
