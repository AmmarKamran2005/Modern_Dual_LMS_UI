import { Badge } from "@/components/ui/badge";
import type { InvoiceStatus } from "@/lib/mock-fees";

export function InvoiceBadge({ status }: { status: InvoiceStatus }) {
  const map = {
    paid: { variant: "success" as const, label: "Paid" },
    partial: { variant: "warning" as const, label: "Partial" },
    overdue: { variant: "danger" as const, label: "Overdue" },
    pending: { variant: "secondary" as const, label: "Pending" },
  };
  const c = map[status];
  return <Badge variant={c.variant}>{c.label}</Badge>;
}
