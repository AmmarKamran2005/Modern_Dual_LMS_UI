"use client";

import * as React from "react";
import {
  Wallet,
  TrendingUp,
  AlertTriangle,
  Receipt,
  Download,
  FileText,
  Send,
} from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { DataTable, type Column } from "@/components/shared/data-table";
import { FilterSelect } from "@/components/shared/filter-select";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { InvoiceBadge } from "@/components/fees/invoice-badge";
import { CollectFeeDialog } from "@/components/fees/collect-fee-dialog";
import { formatPKR, getInitials } from "@/lib/utils";
import { getInvoices, getFeeSummary, type Invoice } from "@/lib/mock-fees";
import type { Mode } from "@/lib/types";

export function FeesView({ mode }: { mode: Mode }) {
  const invoices = React.useMemo(() => getInvoices(mode), [mode]);
  const summary = React.useMemo(() => getFeeSummary(mode), [mode]);
  const [status, setStatus] = React.useState("all");
  const [active, setActive] = React.useState<Invoice | null>(null);
  const [open, setOpen] = React.useState(false);

  const collect = (inv: Invoice) => {
    setActive(inv);
    setOpen(true);
  };

  const filtered = invoices.filter((i) => status === "all" || i.status === status);
  const defaulters = invoices
    .filter((i) => i.status === "overdue")
    .sort((a, b) => b.balance - a.balance);

  const invoiceColumns: Column<Invoice>[] = [
    {
      key: "student",
      header: "Student",
      sortValue: (i) => i.studentName,
      cell: (i) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8"><AvatarFallback>{getInitials(i.studentName)}</AvatarFallback></Avatar>
          <div>
            <p className="font-medium">{i.studentName}</p>
            <p className="text-xs text-muted-foreground">{i.number} · {i.group}</p>
          </div>
        </div>
      ),
    },
    { key: "month", header: "Period", sortValue: (i) => i.month, cell: (i) => i.month },
    {
      key: "amount",
      header: "Amount",
      sortValue: (i) => i.amount,
      cell: (i) => <span className="tabular-nums">{formatPKR(i.amount)}</span>,
    },
    {
      key: "balance",
      header: "Balance",
      sortValue: (i) => i.balance,
      cell: (i) => (
        <span className={`tabular-nums font-medium ${i.balance > 0 ? "text-destructive" : "text-success"}`}>
          {formatPKR(i.balance)}
        </span>
      ),
    },
    { key: "due", header: "Due", cell: (i) => <span className="text-muted-foreground">{i.dueDate}</span> },
    { key: "status", header: "Status", sortValue: (i) => i.status, cell: (i) => <InvoiceBadge status={i.status} /> },
    {
      key: "action",
      header: "",
      cell: (i) =>
        i.balance > 0 ? (
          <div onClick={(e) => e.stopPropagation()}>
            <Button size="sm" className="gap-1.5" onClick={() => collect(i)}>
              <Wallet className="h-3.5 w-3.5" /> Collect
            </Button>
          </div>
        ) : (
          <Button size="sm" variant="ghost" className="gap-1.5 text-muted-foreground">
            <Receipt className="h-3.5 w-3.5" /> Receipt
          </Button>
        ),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Fees & Accounting"
        description="Collect fees, track invoices, and chase defaulters."
      >
        <Button variant="outline" className="gap-2"><Download className="h-4 w-4" /> Export</Button>
        <Button variant="outline" className="gap-2"><FileText className="h-4 w-4" /> Generate invoices</Button>
      </PageHeader>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Collected (MTD)" value={formatPKR(summary.collected, { compact: true })} icon={Wallet} intent="success" />
        <StatCard label="Collection Rate" value={`${summary.collectionRate}%`} icon={TrendingUp} intent="primary" />
        <StatCard label="Outstanding" value={formatPKR(summary.outstanding, { compact: true })} icon={Receipt} intent="warning" />
        <StatCard label="Defaulters" value={formatPKR(summary.defaulterAmount, { compact: true })} icon={AlertTriangle} intent="danger" hint={`${summary.defaulterCount} students`} />
      </div>

      <Tabs defaultValue="invoices">
        <TabsList>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="defaulters">Defaulters ({defaulters.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="invoices">
          <DataTable
            data={filtered}
            columns={invoiceColumns}
            getRowId={(i) => i.id}
            searchAccessor={(i) => `${i.studentName} ${i.number} ${i.group}`}
            searchPlaceholder="Search by student, invoice…"
            toolbar={
              <FilterSelect
                label="Status"
                value={status}
                onChange={setStatus}
                options={[
                  { label: "Paid", value: "paid" },
                  { label: "Partial", value: "partial" },
                  { label: "Overdue", value: "overdue" },
                  { label: "Pending", value: "pending" },
                ]}
              />
            }
            bulkActions={(ids, clear) => (
              <Button variant="outline" size="sm" className="gap-1.5" onClick={clear}>
                <Send className="h-3.5 w-3.5" /> Send reminders ({ids.length})
              </Button>
            )}
          />
        </TabsContent>

        <TabsContent value="defaulters">
          <DataTable
            data={defaulters}
            columns={invoiceColumns.filter((c) => c.key !== "status")}
            getRowId={(i) => i.id}
            searchAccessor={(i) => `${i.studentName} ${i.number}`}
            searchPlaceholder="Search defaulters…"
            bulkActions={(ids, clear) => (
              <Button variant="outline" size="sm" className="gap-1.5" onClick={clear}>
                <Send className="h-3.5 w-3.5" /> WhatsApp reminder ({ids.length})
              </Button>
            )}
          />
        </TabsContent>
      </Tabs>

      <CollectFeeDialog invoice={active} open={open} onOpenChange={setOpen} />
    </div>
  );
}
