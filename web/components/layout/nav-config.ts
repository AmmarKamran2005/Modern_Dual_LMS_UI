import {
  LayoutDashboard,
  Users,
  GraduationCap,
  CalendarCheck,
  Wallet,
  ClipboardList,
  Settings,
  UserPlus,
  BookOpen,
  CalendarRange,
  IdCard,
  MessageSquare,
  BarChart3,
  Building2,
  type LucideIcon,
} from "lucide-react";

import type { Mode } from "@/lib/types";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
}

/**
 * Single-institute navigation. The institute runs EITHER a school OR a
 * coaching academy (chosen once at setup) — only the class/batch entry differs.
 */
export function getNav(mode: Mode): NavItem[] {
  const base = mode === "coaching" ? "/coaching" : "/school";
  return [
    { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { title: "Admissions", href: "/admissions", icon: UserPlus },
    { title: "Students", href: `${base}/students`, icon: Users },
    { title: "Teachers", href: `${base}/teachers`, icon: BookOpen },
    mode === "coaching"
      ? { title: "Batches", href: "/coaching/batches", icon: GraduationCap }
      : { title: "Classes & Sections", href: "/school/classes", icon: Building2 },
    { title: "Timetable", href: "/timetable", icon: CalendarRange },
    { title: "Attendance", href: `${base}/attendance`, icon: CalendarCheck },
    { title: "Fees", href: `${base}/fees`, icon: Wallet },
    {
      title: "Exams & Results",
      href: mode === "coaching" ? "/coaching/tests" : "/school/exams",
      icon: ClipboardList,
    },
    { title: "Cards & Documents", href: "/cards", icon: IdCard },
    { title: "Communication", href: "/communication", icon: MessageSquare },
    { title: "Reports", href: "/reports", icon: BarChart3 },
  ];
}

export const footerNav: NavItem[] = [
  { title: "Settings", href: "/settings", icon: Settings },
];
