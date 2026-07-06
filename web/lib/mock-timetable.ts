/** Timetable + substitution engine (mock, deterministic). */

export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
export const PERIODS = [
  { no: 1, time: "8:00–8:45" },
  { no: 2, time: "8:45–9:30" },
  { no: 3, time: "9:30–10:15" },
  { no: 4, time: "10:45–11:30" }, // after break
  { no: 5, time: "11:30–12:15" },
  { no: 6, time: "12:15–1:00" },
] as const;

export const SECTIONS = [
  "Grade 8 — A",
  "Grade 9 — A",
  "Grade 9 — B",
  "Grade 10 — A",
  "FSc Pre-Med Y1",
] as const;

export interface TTeacher {
  id: string;
  name: string;
  subject: string;
}

export const ttTeachers: TTeacher[] = [
  { id: "t1", name: "Dr. Naveed Akhtar", subject: "Physics" },
  { id: "t2", name: "Prof. Saima Riaz", subject: "Chemistry" },
  { id: "t3", name: "Ahmed Hassan", subject: "Mathematics" },
  { id: "t4", name: "Faiza Malik", subject: "Biology" },
  { id: "t5", name: "Nadia Khan", subject: "English" },
  { id: "t6", name: "Usman Ghani", subject: "Urdu" },
  { id: "t7", name: "Rabia Aslam", subject: "Computer Science" },
  { id: "t8", name: "Tariq Mehmood", subject: "Islamiat" },
  { id: "t9", name: "Dr. Kashif Ali", subject: "Physics" },
  { id: "t10", name: "Hina Farooq", subject: "Mathematics" },
];

export interface Slot {
  section: string;
  day: (typeof DAYS)[number];
  period: number;
  subject: string;
  teacherId: string;
  room: string;
}

const subjectColors: Record<string, string> = {
  Physics: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border-indigo-500/20",
  Chemistry: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border-emerald-500/20",
  Mathematics: "bg-sky-500/10 text-sky-600 dark:text-sky-300 border-sky-500/20",
  Biology: "bg-rose-500/10 text-rose-600 dark:text-rose-300 border-rose-500/20",
  English: "bg-amber-500/10 text-amber-600 dark:text-amber-300 border-amber-500/20",
  Urdu: "bg-violet-500/10 text-violet-600 dark:text-violet-300 border-violet-500/20",
  "Computer Science": "bg-cyan-500/10 text-cyan-600 dark:text-cyan-300 border-cyan-500/20",
  Islamiat: "bg-teal-500/10 text-teal-600 dark:text-teal-300 border-teal-500/20",
};

export function subjectColor(subject: string): string {
  return subjectColors[subject] ?? "bg-muted text-muted-foreground border-border";
}

/**
 * Deterministic full-school timetable. Teacher assignment rotates so each
 * (day, period) never double-books a teacher — clash-free by construction.
 */
export function buildTimetable(): Slot[] {
  const slots: Slot[] = [];
  const n = ttTeachers.length;
  SECTIONS.forEach((section, s) => {
    DAYS.forEach((day, d) => {
      PERIODS.forEach((p, pi) => {
        // Latin-square style rotation → no teacher clash within a period
        const t = ttTeachers[(s + d + pi * 2) % n];
        slots.push({
          section,
          day,
          period: p.no,
          subject: t.subject,
          teacherId: t.id,
          room: `R-${101 + s}`,
        });
      });
    });
  });
  return slots;
}

export const timetable = buildTimetable();

/** Teachers reported absent today (mock: today = Tue). */
export const TODAY: (typeof DAYS)[number] = "Tue";
export const absentToday: string[] = ["t2", "t5"];

export function teacherById(id: string): TTeacher {
  return ttTeachers.find((t) => t.id === id)!;
}

export function isFree(teacherId: string, day: string, period: number): boolean {
  return !timetable.some(
    (s) => s.teacherId === teacherId && s.day === day && s.period === period
  );
}

export interface SubstituteSuggestion {
  teacher: TTeacher;
  sameSubject: boolean;
  loadToday: number;
}

/**
 * Suggest substitutes for a slot: must be present + free in that period.
 * Ranked: same subject first, then lowest load today.
 */
export function suggestSubstitutes(slot: Slot): SubstituteSuggestion[] {
  return ttTeachers
    .filter(
      (t) =>
        t.id !== slot.teacherId &&
        !absentToday.includes(t.id) &&
        isFree(t.id, slot.day, slot.period)
    )
    .map((t) => ({
      teacher: t,
      sameSubject: t.subject === slot.subject,
      loadToday: timetable.filter((s) => s.teacherId === t.id && s.day === slot.day).length,
    }))
    .sort((a, b) =>
      a.sameSubject === b.sameSubject
        ? a.loadToday - b.loadToday
        : a.sameSubject
          ? -1
          : 1
    )
    .slice(0, 3);
}

/** All periods affected today by absent teachers. */
export function affectedSlotsToday(): Slot[] {
  return timetable
    .filter((s) => s.day === TODAY && absentToday.includes(s.teacherId))
    .sort((a, b) => a.period - b.period);
}
