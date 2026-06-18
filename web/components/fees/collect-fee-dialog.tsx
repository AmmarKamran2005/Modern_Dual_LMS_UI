"use client";

import * as React from "react";
import { Wallet, Loader2, CheckCircle2, Printer, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn, formatPKR } from "@/lib/utils";
import type { Invoice, PayMethod } from "@/lib/mock-fees";

const methods: PayMethod[] = ["Cash", "JazzCash", "Easypaisa", "Bank", "Card"];

export function CollectFeeDialog({
  invoice,
  open,
  onOpenChange,
}: {
  invoice: Invoice | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [method, setMethod] = React.useState<PayMethod>("Cash");
  const [amount, setAmount] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [done, setDone] = React.useState(false);

  React.useEffect(() => {
    if (invoice) {
      setAmount(invoice.balance.toString());
      setMethod("Cash");
      setDone(false);
    }
  }, [invoice]);

  if (!invoice) return null;

  const collect = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
    }, 900);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        {done ? (
          <div className="space-y-5 py-2 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-success/10">
              <CheckCircle2 className="h-7 w-7 text-success" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Payment collected</h3>
              <p className="text-sm text-muted-foreground">
                {formatPKR(Number(amount))} received from {invoice.studentName} via {method}.
              </p>
            </div>
            <div className="rounded-lg border bg-muted/30 p-3 text-left text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Receipt</span><span className="font-medium">RCP-{invoice.number.slice(4)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Remaining balance</span><span className="font-medium">{formatPKR(invoice.balance - Number(amount))}</span></div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 gap-1.5"><Printer className="h-4 w-4" /> Print</Button>
              <Button variant="outline" className="flex-1 gap-1.5"><Send className="h-4 w-4" /> WhatsApp</Button>
              <Button className="flex-1" onClick={() => onOpenChange(false)}>Done</Button>
            </div>
          </div>
        ) : (
          <>
            <DialogHeader>
              <div className="mb-1 flex h-10 w-10 items-center justify-center rounded-lg bg-success/10 text-success">
                <Wallet className="h-5 w-5" />
              </div>
              <DialogTitle>Collect fee</DialogTitle>
              <DialogDescription>
                {invoice.studentName} · {invoice.rollNo} · {invoice.number}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-2 rounded-lg border bg-muted/30 p-3 text-center text-sm">
                <div><p className="text-xs text-muted-foreground">Total</p><p className="font-semibold">{formatPKR(invoice.amount)}</p></div>
                <div><p className="text-xs text-muted-foreground">Paid</p><p className="font-semibold text-success">{formatPKR(invoice.paid)}</p></div>
                <div><p className="text-xs text-muted-foreground">Balance</p><p className="font-semibold text-destructive">{formatPKR(invoice.balance)}</p></div>
              </div>

              <div className="space-y-2">
                <Label>Payment method</Label>
                <div className="grid grid-cols-5 gap-1.5">
                  {methods.map((m) => (
                    <button
                      key={m}
                      onClick={() => setMethod(m)}
                      className={cn(
                        "rounded-md border px-1 py-2 text-xs font-medium transition-colors",
                        method === m
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-input text-muted-foreground hover:border-primary/40"
                      )}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="amount">Amount received</Label>
                <Input
                  id="amount"
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="text-lg font-semibold"
                />
                <p className="text-xs text-muted-foreground">
                  Partial payments allowed. Leave full to clear the invoice.
                </p>
              </div>

              <Button className="w-full gap-2" onClick={collect} disabled={loading || !amount}>
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                {loading ? "Processing…" : `Collect ${formatPKR(Number(amount) || 0)}`}
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
