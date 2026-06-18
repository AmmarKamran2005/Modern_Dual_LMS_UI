import { getStudents } from "./mock-students";
import type { Mode } from "./types";

export type InvoiceStatus = "paid" | "partial" | "overdue" | "pending";
export type PayMethod = "Cash" | "JazzCash" | "Easypaisa" | "Bank" | "Card";

export interface Invoice {
  id: string;
  number: string;
  studentId: string;
  studentName: string;
  rollNo: string;
  group: string;
  amount: number;
  paid: number;
  balance: number;
  dueDate: string;
  status: InvoiceStatus;
  method?: PayMethod;
  month: string;
}

const months = ["Jun 2026", "May 2026", "Apr 2026"];

export function getInvoices(mode: Mode): Invoice[] {
  const students = getStudents(mode);
  const out: Invoice[] = [];
  students.forEach((s, i) => {
    const base = mode === "coaching" ? 12000 : 9000;
    const amount = base + (i % 4) * 1500;
    let status: InvoiceStatus;
    let paid: number;
    if (s.feeStatus === "paid") {
      status = "paid";
      paid = amount;
    } else if (s.feeStatus === "partial") {
      status = "partial";
      paid = Math.round(amount * 0.5);
    } else {
      status = i % 5 === 0 ? "pending" : "overdue";
      paid = 0;
    }
    out.push({
      id: `inv-${mode}-${i + 1}`,
      number: `INV-${(4000 + i).toString()}`,
      studentId: s.id,
      studentName: s.name,
      rollNo: s.rollNo,
      group: s.group,
      amount,
      paid,
      balance: amount - paid,
      dueDate: i % 2 === 0 ? "05 Jun 2026" : "10 Jun 2026",
      status,
      method: status === "paid" ? (["Cash", "JazzCash", "Easypaisa", "Bank"][i % 4] as PayMethod) : undefined,
      month: months[i % months.length],
    });
  });
  return out;
}

export function getFeeSummary(mode: Mode) {
  const invoices = getInvoices(mode);
  const expected = invoices.reduce((s, i) => s + i.amount, 0);
  const collected = invoices.reduce((s, i) => s + i.paid, 0);
  const outstanding = invoices.reduce((s, i) => s + i.balance, 0);
  const defaulters = invoices.filter((i) => i.status === "overdue");
  return {
    expected,
    collected,
    outstanding,
    collectionRate: Math.round((collected / expected) * 100),
    defaulterCount: defaulters.length,
    defaulterAmount: defaulters.reduce((s, i) => s + i.balance, 0),
  };
}
