"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Loader2, GraduationCap } from "lucide-react";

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

const schema = z.object({
  name: z.string().min(2, "Enter batch name"),
  subject: z.string().min(2, "Required"),
  teacher: z.string().min(2, "Required"),
  time: z.string().min(2, "Required"),
  capacity: z.string().min(1, "Required"),
  fee: z.string().min(1, "Required"),
});

type FormValues = z.infer<typeof schema>;

export function CreateBatchDialog() {
  const [open, setOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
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
          <Plus className="h-4 w-4" /> Create Batch
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <div className="mb-1 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <GraduationCap className="h-5 w-5" />
          </div>
          <DialogTitle>Create a batch</DialogTitle>
          <DialogDescription>
            Subject × teacher × timing. Capacity and clash checks apply.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="b-name">Batch name</Label>
            <Input id="b-name" placeholder="MDCAT Premium — Evening" {...register("name")} />
            {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="b-subject">Subject</Label>
              <Input id="b-subject" placeholder="Physics" {...register("subject")} />
              {errors.subject && <p className="text-xs text-destructive">{errors.subject.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="b-teacher">Teacher</Label>
              <Input id="b-teacher" placeholder="Dr. Naveed" {...register("teacher")} />
              {errors.teacher && <p className="text-xs text-destructive">{errors.teacher.message}</p>}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-2">
              <Label htmlFor="b-time">Timing</Label>
              <Input id="b-time" placeholder="5–8 PM" {...register("time")} />
              {errors.time && <p className="text-xs text-destructive">{errors.time.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="b-cap">Capacity</Label>
              <Input id="b-cap" type="number" placeholder="60" {...register("capacity")} />
              {errors.capacity && <p className="text-xs text-destructive">{errors.capacity.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="b-fee">Fee (₨)</Label>
              <Input id="b-fee" type="number" placeholder="18000" {...register("fee")} />
              {errors.fee && <p className="text-xs text-destructive">{errors.fee.message}</p>}
            </div>
          </div>
          <DialogFooter className="gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="gap-2">
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              {loading ? "Creating…" : "Create batch"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
