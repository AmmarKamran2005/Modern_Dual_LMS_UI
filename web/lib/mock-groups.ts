export type BatchStatus = "active" | "upcoming" | "completed";

export interface Batch {
  id: string;
  name: string;
  subject: string;
  teacher: string;
  branch: string;
  shift: "Morning" | "Evening" | "Weekend";
  days: string;
  time: string;
  capacity: number;
  enrolled: number;
  fee: number;
  status: BatchStatus;
  startDate: string;
  color: string;
}

const colors = [
  "from-indigo-500 to-violet-500",
  "from-emerald-500 to-teal-500",
  "from-sky-500 to-blue-500",
  "from-amber-500 to-orange-500",
  "from-rose-500 to-pink-500",
  "from-fuchsia-500 to-purple-500",
];

export const batches: Batch[] = [
  { id: "batch-1", name: "MDCAT Premium — Evening", subject: "MDCAT Prep", teacher: "Dr. Naveed Akhtar", branch: "Gulberg Academy", shift: "Evening", days: "Mon–Sat", time: "5:00–8:00 PM", capacity: 60, enrolled: 57, fee: 18000, status: "active", startDate: "Jan 2026", color: colors[0] },
  { id: "batch-2", name: "ECAT Crash Course", subject: "ECAT Prep", teacher: "Prof. Saima Riaz", branch: "Gulberg Academy", shift: "Weekend", days: "Sat–Sun", time: "9:00–1:00 PM", capacity: 40, enrolled: 28, fee: 15000, status: "active", startDate: "Feb 2026", color: colors[1] },
  { id: "batch-3", name: "Physics Evening Batch", subject: "Physics", teacher: "Ahmed Hassan", branch: "Johar Town", shift: "Evening", days: "Mon–Fri", time: "4:00–6:00 PM", capacity: 50, enrolled: 44, fee: 8000, status: "active", startDate: "Jan 2026", color: colors[2] },
  { id: "batch-4", name: "Chemistry Weekend", subject: "Chemistry", teacher: "Faiza Malik", branch: "Johar Town", shift: "Weekend", days: "Sat–Sun", time: "2:00–5:00 PM", capacity: 45, enrolled: 31, fee: 9000, status: "active", startDate: "Mar 2026", color: colors[3] },
  { id: "batch-5", name: "Pre-Med Foundation", subject: "Biology", teacher: "Dr. Imran Shah", branch: "Saddar MDCAT Center", shift: "Morning", days: "Mon–Sat", time: "8:00–11:00 AM", capacity: 55, enrolled: 39, fee: 12000, status: "active", startDate: "Jan 2026", color: colors[4] },
  { id: "batch-6", name: "MDCAT Summer Intensive", subject: "MDCAT Prep", teacher: "Nadia Khan", branch: "Saddar MDCAT Center", shift: "Morning", days: "Mon–Sat", time: "9:00–2:00 PM", capacity: 50, enrolled: 0, fee: 22000, status: "upcoming", startDate: "Jul 2026", color: colors[5] },
  { id: "batch-7", name: "ECAT Maths Booster", subject: "Mathematics", teacher: "Usman Ghani", branch: "Gulberg Academy", shift: "Evening", days: "Tue–Thu", time: "6:00–8:00 PM", capacity: 35, enrolled: 35, fee: 7000, status: "active", startDate: "Feb 2026", color: colors[0] },
  { id: "batch-8", name: "O-Level Physics 2025", subject: "Physics", teacher: "Tariq Mehmood", branch: "Johar Town", shift: "Weekend", days: "Sat", time: "10:00–1:00 PM", capacity: 30, enrolled: 30, fee: 10000, status: "completed", startDate: "Sep 2025", color: colors[2] },
];

export function getBatchById(id: string): Batch | undefined {
  return batches.find((b) => b.id === id);
}

// ---- School classes ----

export interface Section {
  name: string;
  incharge: string;
  students: number;
  room: string;
}

export interface ClassGroup {
  id: string;
  grade: string;
  campus: string;
  session: string;
  subjects: number;
  sections: Section[];
}

export const classes: ClassGroup[] = [
  {
    id: "class-1",
    grade: "Grade 9",
    campus: "DHA Phase 5 Campus",
    session: "2025–2026",
    subjects: 8,
    sections: [
      { name: "A", incharge: "Nadia Khan", students: 38, room: "R-101" },
      { name: "B", incharge: "Rabia Aslam", students: 36, room: "R-102" },
      { name: "C", incharge: "Hina Farooq", students: 34, room: "R-103" },
    ],
  },
  {
    id: "class-2",
    grade: "Grade 10",
    campus: "DHA Phase 5 Campus",
    session: "2025–2026",
    subjects: 8,
    sections: [
      { name: "A", incharge: "Sana Yousaf", students: 40, room: "R-201" },
      { name: "B", incharge: "Maria Iqbal", students: 37, room: "R-202" },
    ],
  },
  {
    id: "class-3",
    grade: "FSc Pre-Medical Y1",
    campus: "DHA Phase 5 Campus",
    session: "2025–2026",
    subjects: 6,
    sections: [
      { name: "A", incharge: "Dr. Kashif Ali", students: 45, room: "R-301" },
      { name: "B", incharge: "Ayesha Tariq", students: 42, room: "R-302" },
    ],
  },
  {
    id: "class-4",
    grade: "Grade 8",
    campus: "Bahria Town Campus",
    session: "2025–2026",
    subjects: 7,
    sections: [
      { name: "A", incharge: "Zubair Ahmed", students: 35, room: "B-101" },
      { name: "B", incharge: "Bilal Saeed", students: 33, room: "B-102" },
    ],
  },
  {
    id: "class-5",
    grade: "FSc Pre-Engineering Y2",
    campus: "Bahria Town Campus",
    session: "2025–2026",
    subjects: 6,
    sections: [{ name: "A", incharge: "Faiza Malik", students: 39, room: "B-301" }],
  },
];
