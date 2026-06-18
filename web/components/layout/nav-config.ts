import {
  LayoutDashboard,
  Users,
  GraduationCap,
  CalendarCheck,
  Wallet,
  ClipboardList,
  Megaphone,
  Sparkles,
  BarChart3,
  Settings,
  UserPlus,
  BookOpen,
  Library,
  Bus,
  CreditCard,
  FileText,
  MessageSquare,
  Building2,
  type LucideIcon,
} from "lucide-react";

import type { Mode } from "@/lib/types";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
}

export interface NavSection {
  label: string;
  items: NavItem[];
}

const coachingNav: NavSection[] = [
  {
    label: "Overview",
    items: [
      { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { title: "Admissions CRM", href: "/coaching/crm", icon: UserPlus, badge: "12" },
    ],
  },
  {
    label: "Academics",
    items: [
      { title: "Students", href: "/coaching/students", icon: Users },
      { title: "Batches", href: "/coaching/batches", icon: GraduationCap },
      { title: "Teachers", href: "/coaching/teachers", icon: BookOpen },
      { title: "Attendance", href: "/coaching/attendance", icon: CalendarCheck },
      { title: "Tests & Exams", href: "/coaching/tests", icon: ClipboardList },
    ],
  },
  {
    label: "Operations",
    items: [
      { title: "Fees & Finance", href: "/coaching/fees", icon: Wallet },
      { title: "Communication", href: "/communication", icon: MessageSquare },
      { title: "Announcements", href: "/coaching/announcements", icon: Megaphone },
    ],
  },
  {
    label: "Intelligence",
    items: [
      { title: "AI Insights", href: "/ai", icon: Sparkles, badge: "AI" },
      { title: "Reports", href: "/reports", icon: BarChart3 },
    ],
  },
];

const schoolNav: NavSection[] = [
  {
    label: "Overview",
    items: [
      { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { title: "Admissions", href: "/school/admissions", icon: UserPlus, badge: "8" },
    ],
  },
  {
    label: "Academics",
    items: [
      { title: "Students", href: "/school/students", icon: Users },
      { title: "Classes & Sections", href: "/school/classes", icon: Building2 },
      { title: "Teachers", href: "/school/teachers", icon: BookOpen },
      { title: "Attendance", href: "/school/attendance", icon: CalendarCheck },
      { title: "Exams & Results", href: "/school/exams", icon: FileText },
    ],
  },
  {
    label: "Operations",
    items: [
      { title: "Fees & Challans", href: "/school/fees", icon: CreditCard },
      { title: "Transport", href: "/school/transport", icon: Bus },
      { title: "Library", href: "/school/library", icon: Library },
      { title: "Communication", href: "/communication", icon: MessageSquare },
    ],
  },
  {
    label: "Intelligence",
    items: [
      { title: "AI Insights", href: "/ai", icon: Sparkles, badge: "AI" },
      { title: "Reports", href: "/reports", icon: BarChart3 },
    ],
  },
];

const footerNav: NavItem[] = [
  { title: "Settings", href: "/settings", icon: Settings },
];

export function getNav(mode: Mode): NavSection[] {
  return mode === "coaching" ? coachingNav : schoolNav;
}

export { footerNav };
