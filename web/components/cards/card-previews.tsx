import { GraduationCap, User } from "lucide-react";

import { INSTITUTE } from "@/lib/institute";
import type { AdmissionApplication } from "@/lib/mock-admissions";
import type { Student } from "@/lib/mock-students";

function QrBlock({ size = 56 }: { size?: number }) {
  // Decorative QR placeholder
  const cells = [1,0,1,1,0,1,1,0,1,0,1,0,1,1,0,1,0,0,1,1,1,0,1,1,0,1,0,1,0,1,1,0,1,0,1,1,1,1,0,0,1,0,1,1,0,1,0,1,1];
  return (
    <div
      className="grid shrink-0 grid-cols-7 gap-[2px] rounded bg-white p-1"
      style={{ width: size, height: size }}
    >
      {cells.map((c, i) => (
        <span key={i} className={c ? "bg-slate-900" : "bg-white"} />
      ))}
    </div>
  );
}

/** Entry-test admit card (A5-style) */
export function AdmitCardPreview({ app }: { app: AdmissionApplication }) {
  const test = INSTITUTE.admissionCampaign.entryTest;
  return (
    <div className="overflow-hidden rounded-xl border bg-white text-slate-900 shadow-md">
      {/* header */}
      <div className="flex items-center gap-3 border-b-2 border-primary bg-slate-50 px-5 py-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-white">
          <GraduationCap className="h-6 w-6" />
        </span>
        <div className="flex-1">
          <p className="text-base font-bold leading-tight">{INSTITUTE.name}</p>
          <p className="text-[11px] text-slate-500">{INSTITUTE.address}</p>
        </div>
        <div className="text-right">
          <p className="rounded bg-primary px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
            Entry Test Admit Card
          </p>
          <p className="mt-1 text-[10px] text-slate-500">Session {INSTITUTE.session}</p>
        </div>
      </div>

      <div className="flex gap-5 px-5 py-4">
        <div className="flex h-24 w-20 shrink-0 flex-col items-center justify-center rounded-md border-2 border-dashed border-slate-300 bg-slate-50 text-slate-400">
          <User className="h-8 w-8" />
          <span className="text-[9px]">Photo</span>
        </div>
        <div className="grid flex-1 grid-cols-2 gap-x-6 gap-y-2 text-[13px]">
          <Field label="Application No" value={app.appNo} strong />
          <Field label="Program Applied" value={app.program} />
          <Field label="Candidate Name" value={app.name} strong />
          <Field label="Father's Name" value={app.fatherName} />
          <Field label="B-Form / CNIC" value={app.bForm} />
          <Field label="Contact" value={app.phone} />
        </div>
        <QrBlock />
      </div>

      <div className="mx-5 rounded-lg bg-primary/5 px-4 py-3 text-[13px]">
        <div className="grid grid-cols-3 gap-3">
          <Field label="Test Date" value={test.date} strong />
          <Field label="Time" value={test.time} strong />
          <Field label="Venue" value={test.venue} />
        </div>
      </div>

      <div className="px-5 py-3">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
          Instructions
        </p>
        <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11px] text-slate-600">
          {test.instructions.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </div>

      <div className="flex items-end justify-between border-t px-5 py-3">
        <p className="text-[10px] text-slate-400">
          Computer-generated document — no signature required.
        </p>
        <div className="text-center">
          <div className="mb-1 h-px w-28 bg-slate-400" />
          <p className="text-[10px] text-slate-500">Controller of Admissions</p>
        </div>
      </div>
    </div>
  );
}

/** Student ID card (CR80 vertical style) */
export function IdCardPreview({
  student,
}: {
  student: Pick<Student, "name" | "rollNo" | "group"> & { validity?: string };
}) {
  return (
    <div className="mx-auto w-60 overflow-hidden rounded-2xl border bg-white text-slate-900 shadow-lg">
      <div className="relative bg-gradient-to-br from-primary to-violet-600 px-4 pb-10 pt-4 text-white">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-white/20">
            <GraduationCap className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <p className="text-[11px] font-bold">{INSTITUTE.name}</p>
            <p className="text-[8px] text-white/70">STUDENT IDENTITY CARD</p>
          </div>
        </div>
        <div className="absolute -bottom-9 left-1/2 flex h-[72px] w-[72px] -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-slate-100 text-slate-400">
          <User className="h-8 w-8" />
        </div>
      </div>
      <div className="px-4 pb-4 pt-11 text-center">
        <p className="text-sm font-bold leading-tight">{student.name}</p>
        <p className="text-[11px] text-slate-500">{student.group}</p>
        <div className="mt-3 grid grid-cols-2 gap-2 text-left text-[10px]">
          <div className="rounded-md bg-slate-50 px-2 py-1.5">
            <p className="text-slate-400">Roll No</p>
            <p className="font-semibold">{student.rollNo}</p>
          </div>
          <div className="rounded-md bg-slate-50 px-2 py-1.5">
            <p className="text-slate-400">Valid Till</p>
            <p className="font-semibold">{student.validity ?? "Jun 2027"}</p>
          </div>
        </div>
        {/* barcode strip */}
        <div className="mt-3 flex h-7 items-stretch justify-center gap-[1.5px] overflow-hidden rounded bg-white px-2">
          {Array.from({ length: 36 }).map((_, i) => (
            <span
              key={i}
              className="bg-slate-900"
              style={{ width: i % 5 === 0 ? 2.5 : 1.2 }}
            />
          ))}
        </div>
        <p className="mt-2 text-[8px] text-slate-400">
          If found, return to {INSTITUTE.name}, {INSTITUTE.city}
        </p>
      </div>
    </div>
  );
}

/** Enrollment confirmation card */
export function EnrollmentCardPreview({ app }: { app: AdmissionApplication }) {
  return (
    <div className="overflow-hidden rounded-xl border bg-white text-slate-900 shadow-md">
      <div className="flex items-center gap-3 border-b-2 border-success bg-emerald-50 px-5 py-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-success text-white">
          <GraduationCap className="h-6 w-6" />
        </span>
        <div className="flex-1">
          <p className="text-base font-bold leading-tight">{INSTITUTE.name}</p>
          <p className="text-[11px] text-slate-500">Session {INSTITUTE.session}</p>
        </div>
        <p className="rounded bg-success px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
          Enrollment Card
        </p>
      </div>
      <div className="grid grid-cols-2 gap-x-6 gap-y-2 px-5 py-4 text-[13px]">
        <Field label="Roll Number" value={app.rollNo ?? "FCM-26-XXX"} strong />
        <Field label="Program" value={app.program} strong />
        <Field label="Student Name" value={app.name} />
        <Field label="Father's Name" value={app.fatherName} />
        <Field label="Application No" value={app.appNo} />
        <Field label="B-Form / CNIC" value={app.bForm} />
      </div>
      <div className="border-t bg-slate-50 px-5 py-3 text-[11px] text-slate-500">
        Congratulations! Classes begin <b>01 Aug 2026</b>. Collect your ID card
        from the admin office with this enrollment card.
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  strong,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-wide text-slate-400">{label}</p>
      <p className={strong ? "font-bold" : "font-medium"}>{value}</p>
    </div>
  );
}
