export type Mode = "coaching" | "school";

export type Role =
  | "owner"
  | "admin"
  | "front-desk"
  | "accountant"
  | "teacher"
  | "student"
  | "parent";

export interface MockUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  roleLabel: string;
  avatar?: string;
  organization: string;
}

export interface KpiTrendPoint {
  label: string;
  value: number;
}

export interface Kpi {
  id: string;
  label: string;
  value: string;
  rawValue: number;
  delta: number; // percentage change vs previous period
  trend: KpiTrendPoint[];
  icon: string;
  intent: "primary" | "success" | "warning" | "danger" | "info";
}

export interface RevenuePoint {
  month: string;
  coaching: number;
  school: number;
  target: number;
}

export interface GrowthPoint {
  month: string;
  active: number;
  new: number;
  churned: number;
}

export interface BranchHealth {
  id: string;
  name: string;
  type: Mode;
  city: string;
  score: number;
  revenue: number;
  students: number;
  collection: number; // %
  attendance: number; // %
  trend: number; // delta %
}

export interface ActivityItem {
  id: string;
  type:
    | "admission"
    | "payment"
    | "attendance"
    | "exam"
    | "complaint"
    | "lead"
    | "announcement";
  title: string;
  description: string;
  time: string;
  actor: string;
  amount?: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  unread: boolean;
  intent: "info" | "success" | "warning" | "danger";
}

export interface AiInsight {
  id: string;
  severity: "info" | "opportunity" | "warning" | "critical";
  title: string;
  detail: string;
  action: string;
}

export interface FeeCollection {
  expected: number;
  invoiced: number;
  collected: number;
  outstanding: number;
}

export interface Defaulter {
  id: string;
  name: string;
  branch: string;
  amount: number;
  daysOverdue: number;
  avatar?: string;
}
