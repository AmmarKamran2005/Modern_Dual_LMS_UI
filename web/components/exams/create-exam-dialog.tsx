"use client";

import * as React from "react";
import { Plus, Loader2, FileText, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function CreateExamDialog() {
  const [open, setOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOpen(false);
    }, 900);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" /> Create Exam
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <div className="mb-1 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <FileText className="h-5 w-5" />
          </div>
          <DialogTitle>Create an exam</DialogTitle>
          <DialogDescription>
            Configure the exam. Generate questions manually, from the bank, or with AI.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="ex-title">Exam title</Label>
            <Input id="ex-title" placeholder="Physics Weekly Test #15" required />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="ex-type">Type</Label>
              <select id="ex-type" className="flex h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <option>MCQ</option><option>Subjective</option><option>OMR</option>
                <option>Mock</option><option>Grand Test</option><option>Weekly</option><option>Monthly</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="ex-subject">Subject</Label>
              <Input id="ex-subject" placeholder="Physics" required />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-2">
              <Label htmlFor="ex-date">Date</Label>
              <Input id="ex-date" type="date" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ex-marks">Total marks</Label>
              <Input id="ex-marks" type="number" placeholder="50" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ex-dur">Duration (min)</Label>
              <Input id="ex-dur" type="number" placeholder="60" required />
            </div>
          </div>
          <button
            type="button"
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-primary/40 bg-primary/5 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
          >
            <Sparkles className="h-4 w-4" /> Generate questions with AI
          </button>
          <DialogFooter className="gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={loading} className="gap-2">
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              {loading ? "Creating…" : "Create exam"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
