import type { Mode } from "./types";

export type ExamType = "MCQ" | "Subjective" | "OMR" | "Mock" | "Grand Test" | "Weekly" | "Monthly";
export type ExamStatus = "scheduled" | "ongoing" | "grading" | "published";

export interface Exam {
  id: string;
  title: string;
  type: ExamType;
  subject: string;
  group: string;
  date: string;
  totalMarks: number;
  students: number;
  status: ExamStatus;
  avgScore?: number;
  passRate?: number;
  highest?: number;
}

const coachingExams: Exam[] = [
  { id: "ex-c1", title: "MDCAT Grand Test #6", type: "Grand Test", subject: "All Subjects", group: "MDCAT Premium", date: "20 Jun 2026", totalMarks: 200, students: 57, status: "scheduled" },
  { id: "ex-c2", title: "Physics Weekly Test #14", type: "Weekly", subject: "Physics", group: "Physics Evening", date: "15 Jun 2026", totalMarks: 50, students: 44, status: "published", avgScore: 38, passRate: 86, highest: 49 },
  { id: "ex-c3", title: "Chemistry Mock #6", type: "Mock", subject: "Chemistry", group: "Chemistry Weekend", date: "12 Jun 2026", totalMarks: 100, students: 31, status: "grading" },
  { id: "ex-c4", title: "Biology MCQ Quiz", type: "MCQ", subject: "Biology", group: "Pre-Med Foundation", date: "10 Jun 2026", totalMarks: 30, students: 39, status: "published", avgScore: 22, passRate: 79, highest: 30 },
  { id: "ex-c5", title: "ECAT OMR Practice", type: "OMR", subject: "All Subjects", group: "ECAT Crash Course", date: "08 Jun 2026", totalMarks: 100, students: 28, status: "published", avgScore: 64, passRate: 71, highest: 92 },
  { id: "ex-c6", title: "Maths Monthly Assessment", type: "Monthly", subject: "Mathematics", group: "ECAT Maths Booster", date: "22 Jun 2026", totalMarks: 75, students: 35, status: "scheduled" },
];

const schoolExams: Exam[] = [
  { id: "ex-s1", title: "Mid-Term — Mathematics", type: "Subjective", subject: "Mathematics", group: "Grade 9 — A", date: "18 Jun 2026", totalMarks: 100, students: 38, status: "grading" },
  { id: "ex-s2", title: "Mid-Term — Physics", type: "Subjective", subject: "Physics", group: "Grade 10 — B", date: "16 Jun 2026", totalMarks: 100, students: 37, status: "published", avgScore: 72, passRate: 92, highest: 96 },
  { id: "ex-s3", title: "Monthly Test — Biology", type: "Monthly", subject: "Biology", group: "FSc Pre-Medical Y1", date: "14 Jun 2026", totalMarks: 50, students: 45, status: "published", avgScore: 41, passRate: 89, highest: 50 },
  { id: "ex-s4", title: "English MCQ Quiz", type: "MCQ", subject: "English", group: "Grade 8 — A", date: "12 Jun 2026", totalMarks: 25, students: 35, status: "published", avgScore: 19, passRate: 94, highest: 25 },
  { id: "ex-s5", title: "Final Term — Chemistry", type: "Subjective", subject: "Chemistry", group: "FSc Pre-Engineering Y2", date: "25 Jun 2026", totalMarks: 100, students: 39, status: "scheduled" },
];

export function getExams(mode: Mode): Exam[] {
  return mode === "coaching" ? coachingExams : schoolExams;
}

export interface MeritEntry {
  rank: number;
  name: string;
  rollNo: string;
  score: number;
  total: number;
  grade: string;
}

export function getMeritList(total = 100): MeritEntry[] {
  const names = [
    "Hira Khan", "Ahmed Raza", "Fatima Noor", "Usman Tariq", "Ayesha Malik",
    "Bilal Sheikh", "Zainab Ali", "Hassan Butt", "Mariam Iqbal", "Saad Qureshi",
  ];
  return names.map((name, i) => {
    const score = total - i * (total > 100 ? 7 : 4) - (i % 2);
    const pct = (score / total) * 100;
    const grade = pct >= 90 ? "A+" : pct >= 80 ? "A" : pct >= 70 ? "B" : "C";
    return {
      rank: i + 1,
      name,
      rollNo: `R-${1001 + i}`,
      score,
      total,
      grade,
    };
  });
}
