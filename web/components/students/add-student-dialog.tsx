"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Loader2, UserPlus } from "lucide-react";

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
import type { Mode } from "@/lib/types";

const schema = z.object({
  name: z.string().min(2, "Enter full name"),
  phone: z.string().min(10, "Enter a valid phone"),
  guardian: z.string().min(2, "Enter guardian name"),
  group: z.string().min(1, "Required"),
  branch: z.string().min(1, "Required"),
});

type FormValues = z.infer<typeof schema>;

export function AddStudentDialog({ mode }: { mode: Mode }) {
  const [open, setOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const groupLabel = mode === "coaching" ? "Batch" : "Class & Section";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOpen(false);
      reset();
    }, 900);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" /> New Admission
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <div className="mb-1 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <UserPlus className="h-5 w-5" />
          </div>
          <DialogTitle>New {mode === "coaching" ? "admission" : "enrollment"}</DialogTitle>
          <DialogDescription>
            Register a new student. A roll number, ID card, and fee invoice are
            generated automatically.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full name</Label>
            <Input id="name" placeholder="Ahmed Khan" {...register("name")} />
            {errors.name && (
              <p className="text-xs text-destructive">{errors.name.message}</p>
            )}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" placeholder="+92 300 1234567" {...register("phone")} />
              {errors.phone && (
                <p className="text-xs text-destructive">{errors.phone.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="guardian">Guardian</Label>
              <Input id="guardian" placeholder="Father's name" {...register("guardian")} />
              {errors.guardian && (
                <p className="text-xs text-destructive">{errors.guardian.message}</p>
              )}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="group">{groupLabel}</Label>
              <Input
                id="group"
                placeholder={mode === "coaching" ? "MDCAT Premium" : "Grade 9 — A"}
                {...register("group")}
              />
              {errors.group && (
                <p className="text-xs text-destructive">{errors.group.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="branch">{mode === "coaching" ? "Branch" : "Campus"}</Label>
              <Input id="branch" placeholder="Gulberg" {...register("branch")} />
              {errors.branch && (
                <p className="text-xs text-destructive">{errors.branch.message}</p>
              )}
            </div>
          </div>

          <DialogFooter className="gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="gap-2">
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              {loading ? "Admitting…" : "Admit student"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
