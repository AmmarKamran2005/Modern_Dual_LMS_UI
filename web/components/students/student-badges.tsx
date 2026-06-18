import { Badge } from "@/components/ui/badge";
import type { FeeStatus, StudentStatus } from "@/lib/mock-students";

export function FeeStatusBadge({ status }: { status: FeeStatus }) {
  const map = {
    paid: { variant: "success" as const, label: "Paid" },
    partial: { variant: "warning" as const, label: "Partial" },
    overdue: { variant: "danger" as const, label: "Overdue" },
  };
  const c = map[status];
  return <Badge variant={c.variant}>{c.label}</Badge>;
}

export function StudentStatusBadge({ status }: { status: StudentStatus }) {
  const map = {
    active: { variant: "success" as const, label: "Active" },
    inactive: { variant: "secondary" as const, label: "Inactive" },
    alumni: { variant: "info" as const, label: "Alumni" },
  };
  const c = map[status];
  return (
    <span className="inline-flex items-center gap-1.5 text-sm">
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === "active"
            ? "bg-success"
            : status === "alumni"
              ? "bg-info"
              : "bg-muted-foreground"
        }`}
      />
      {c.label}
    </span>
  );
}
