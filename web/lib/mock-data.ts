import type {
  ActivityItem,
  AiInsight,
  BranchHealth,
  Defaulter,
  FeeCollection,
  GrowthPoint,
  Kpi,
  MockUser,
  NotificationItem,
  RevenuePoint,
} from "./types";

export const mockUser: MockUser = {
  id: "u_owner_01",
  name: "Bilal Ahmed",
  email: "bilal@edusphere.pk",
  role: "owner",
  roleLabel: "Owner & Director",
  organization: "Falcon Education Network",
  avatar: "https://api.dicebear.com/9.x/initials/svg?seed=Bilal%20Ahmed",
};

const spark = (seed: number[]): { label: string; value: number }[] =>
  seed.map((value, i) => ({ label: `P${i + 1}`, value }));

export const kpis: Kpi[] = [
  {
    id: "revenue",
    label: "Total Revenue",
    value: "₨ 4.82Cr",
    rawValue: 48200000,
    delta: 12.4,
    icon: "wallet",
    intent: "primary",
    trend: spark([32, 38, 35, 42, 45, 41, 48]),
  },
  {
    id: "collection",
    label: "Fee Collection",
    value: "87.6%",
    rawValue: 87.6,
    delta: 3.1,
    icon: "trending-up",
    intent: "success",
    trend: spark([78, 80, 79, 83, 85, 84, 88]),
  },
  {
    id: "students",
    label: "Active Students",
    value: "6,248",
    rawValue: 6248,
    delta: 5.8,
    icon: "users",
    intent: "info",
    trend: spark([5400, 5600, 5750, 5900, 6010, 6150, 6248]),
  },
  {
    id: "admissions",
    label: "New Admissions",
    value: "412",
    rawValue: 412,
    delta: 18.2,
    icon: "user-plus",
    intent: "primary",
    trend: spark([240, 280, 300, 330, 360, 390, 412]),
  },
  {
    id: "defaulters",
    label: "Defaulters",
    value: "₨ 38.4L",
    rawValue: 3840000,
    delta: -6.4,
    icon: "alert-triangle",
    intent: "danger",
    trend: spark([52, 49, 47, 45, 43, 41, 38]),
  },
  {
    id: "attendance",
    label: "Avg Attendance",
    value: "91.3%",
    rawValue: 91.3,
    delta: 1.4,
    icon: "calendar-check",
    intent: "success",
    trend: spark([88, 89, 90, 89, 91, 90, 91]),
  },
];

export const revenueData: RevenuePoint[] = [
  { month: "Jul", coaching: 2100000, school: 1500000, target: 3400000 },
  { month: "Aug", coaching: 2300000, school: 1650000, target: 3600000 },
  { month: "Sep", coaching: 2250000, school: 1700000, target: 3800000 },
  { month: "Oct", coaching: 2600000, school: 1820000, target: 4000000 },
  { month: "Nov", coaching: 2750000, school: 1900000, target: 4200000 },
  { month: "Dec", coaching: 2680000, school: 1880000, target: 4300000 },
  { month: "Jan", coaching: 3050000, school: 2050000, target: 4500000 },
  { month: "Feb", coaching: 2980000, school: 2100000, target: 4600000 },
  { month: "Mar", coaching: 3250000, school: 2200000, target: 4800000 },
  { month: "Apr", coaching: 3400000, school: 2280000, target: 4900000 },
  { month: "May", coaching: 3550000, school: 2350000, target: 5100000 },
  { month: "Jun", coaching: 3720000, school: 2480000, target: 5200000 },
];

export const growthData: GrowthPoint[] = [
  { month: "Jul", active: 5400, new: 240, churned: 60 },
  { month: "Aug", active: 5600, new: 280, churned: 80 },
  { month: "Sep", active: 5750, new: 300, churned: 150 },
  { month: "Oct", active: 5900, new: 330, churned: 180 },
  { month: "Nov", active: 6010, new: 360, churned: 250 },
  { month: "Dec", active: 6150, new: 390, churned: 250 },
  { month: "Jan", active: 6248, new: 412, churned: 314 },
];

export const branches: BranchHealth[] = [
  {
    id: "b1",
    name: "DHA Phase 5 Campus",
    type: "school",
    city: "Lahore",
    score: 92,
    revenue: 9800000,
    students: 1420,
    collection: 94.2,
    attendance: 93.8,
    trend: 8.4,
  },
  {
    id: "b2",
    name: "Gulberg Academy",
    type: "coaching",
    city: "Lahore",
    score: 88,
    revenue: 8600000,
    students: 1180,
    collection: 90.1,
    attendance: 91.2,
    trend: 5.1,
  },
  {
    id: "b3",
    name: "Johar Town Branch",
    type: "coaching",
    city: "Lahore",
    score: 81,
    revenue: 7200000,
    students: 980,
    collection: 86.4,
    attendance: 89.5,
    trend: 2.7,
  },
  {
    id: "b4",
    name: "Bahria Town Campus",
    type: "school",
    city: "Rawalpindi",
    score: 76,
    revenue: 6400000,
    students: 870,
    collection: 82.0,
    attendance: 88.1,
    trend: -1.2,
  },
  {
    id: "b5",
    name: "Saddar MDCAT Center",
    type: "coaching",
    city: "Karachi",
    score: 64,
    revenue: 5100000,
    students: 640,
    collection: 73.6,
    attendance: 84.3,
    trend: -4.8,
  },
];

export const feeCollection: FeeCollection = {
  expected: 55000000,
  invoiced: 52000000,
  collected: 48200000,
  outstanding: 3840000,
};

export const defaulters: Defaulter[] = [
  { id: "d1", name: "Hassan Raza", branch: "Saddar MDCAT", amount: 84000, daysOverdue: 62 },
  { id: "d2", name: "Ayesha Khan", branch: "Bahria Town", amount: 62000, daysOverdue: 45 },
  { id: "d3", name: "Usman Tariq", branch: "Johar Town", amount: 55000, daysOverdue: 38 },
  { id: "d4", name: "Fatima Noor", branch: "Saddar MDCAT", amount: 48000, daysOverdue: 31 },
  { id: "d5", name: "Zain Malik", branch: "Gulberg", amount: 42000, daysOverdue: 22 },
];

export const activities: ActivityItem[] = [
  {
    id: "a1",
    type: "payment",
    title: "Fee collected",
    description: "MDCAT Premium Batch — installment 3",
    time: "2 min ago",
    actor: "Sana (Front Desk)",
    amount: 35000,
  },
  {
    id: "a2",
    type: "admission",
    title: "New admission",
    description: "Grade 9 Section A — DHA Phase 5 Campus",
    time: "18 min ago",
    actor: "Imran (Admin)",
  },
  {
    id: "a3",
    type: "exam",
    title: "Result published",
    description: "Physics Weekly Test #14 — merit list ready",
    time: "1 hour ago",
    actor: "Dr. Naveed (Teacher)",
  },
  {
    id: "a4",
    type: "lead",
    title: "Lead converted",
    description: "ECAT Crash Course — from Facebook campaign",
    time: "2 hours ago",
    actor: "Hira (Front Desk)",
  },
  {
    id: "a5",
    type: "complaint",
    title: "Complaint resolved",
    description: "Transport route #4 timing — Bahria Town Campus",
    time: "3 hours ago",
    actor: "Ali (Admin)",
  },
  {
    id: "a6",
    type: "attendance",
    title: "Attendance flagged",
    description: "23 students below 75% in Chemistry Evening",
    time: "4 hours ago",
    actor: "System",
  },
];

export const notifications: NotificationItem[] = [
  {
    id: "n1",
    title: "Collection dropped at Saddar MDCAT",
    description: "Fee collection fell 18% vs last month — 12 students overdue.",
    time: "10 min ago",
    unread: true,
    intent: "danger",
  },
  {
    id: "n2",
    title: "Batch nearing capacity",
    description: "Evening MDCAT Premium is 95% full — consider a second batch.",
    time: "1 hour ago",
    unread: true,
    intent: "warning",
  },
  {
    id: "n3",
    title: "Payroll approval pending",
    description: "June payroll run for 142 staff awaits your approval.",
    time: "3 hours ago",
    unread: true,
    intent: "info",
  },
  {
    id: "n4",
    title: "Result published successfully",
    description: "Grade 10 Mid-Term results sent to 320 parents.",
    time: "Yesterday",
    unread: false,
    intent: "success",
  },
];

export const aiInsights: AiInsight[] = [
  {
    id: "ai1",
    severity: "critical",
    title: "Saddar MDCAT needs attention",
    detail: "Collection down 18% and attendance below network average. 12 students at dropout risk.",
    action: "Review branch",
  },
  {
    id: "ai2",
    severity: "warning",
    title: "42 students flagged at-risk",
    detail: "Declining attendance + result drop this week across 3 branches.",
    action: "View at-risk list",
  },
  {
    id: "ai3",
    severity: "opportunity",
    title: "Open a second Evening MDCAT batch",
    detail: "Current batch is 95% full with a waitlist of 28 — projected ₨ 1.2L/mo uplift.",
    action: "Create batch",
  },
  {
    id: "ai4",
    severity: "info",
    title: "Next-month revenue forecast",
    detail: "Projected ₨ 5.4Cr (±6%), up 8% on enrollment momentum.",
    action: "View forecast",
  },
];

export const gradeDistribution = [
  { grade: "A+", count: 820 },
  { grade: "A", count: 1240 },
  { grade: "B", count: 1680 },
  { grade: "C", count: 980 },
  { grade: "D", count: 420 },
  { grade: "F", count: 180 },
];
