import Link from "next/link";
import {
  ArrowRight,
  GraduationCap,
  Check,
  MapPin,
  Phone,
  Mail,
  BookOpen,
  Users,
  Trophy,
  FlaskConical,
  CalendarRange,
  Search,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Logo } from "@/components/layout/logo";
import { INSTITUTE } from "@/lib/institute";

export default function InstituteHomePage() {
  const c = INSTITUTE.admissionCampaign;

  return (
    <div className="min-h-screen bg-background">
      {/* ===== Header ===== */}
      <header className="sticky top-0 z-50 border-b bg-background/85 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <Logo showText={false} />
            <div className="leading-tight">
              <p className="text-[15px] font-semibold">{INSTITUTE.name}</p>
              <p className="text-[10px] text-muted-foreground">{INSTITUTE.tagline}</p>
            </div>
          </div>
          <div className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <a href="#programs" className="hover:text-foreground">Programs</a>
            <a href="#admissions" className="hover:text-foreground">Admissions</a>
            <a href="#contact" className="hover:text-foreground">Contact</a>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/apply/status">Track Application</Link>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link href="/portal/login">Portal Login</Link>
            </Button>
          </div>
        </nav>
      </header>

      {/* ===== Hero ===== */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/[0.06] via-transparent to-transparent" />
        <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 lg:py-28">
          <Badge variant="success" className="mb-5 gap-1.5 px-3 py-1 text-xs">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
            {c.title}
          </Badge>
          <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Begin your journey at{" "}
            <span className="text-primary">{INSTITUTE.name}</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
            Apply online in 5 minutes. Entry test on {c.entryTest.date} —
            last date to apply {c.lastDate}.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" asChild className="gap-2 px-8 text-base">
              <Link href="/apply">
                Apply for Admission <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="gap-2 text-base">
              <Link href="/apply/status">
                <Search className="h-4 w-4" /> Track your application
              </Link>
            </Button>
          </div>

          {/* admission steps */}
          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-5">
            {[
              "Apply Online",
              "Application Review",
              "Entry Test",
              "Merit List",
              "Enrollment",
            ].map((step, i) => (
              <div key={step} className="flex flex-col items-center gap-2 rounded-xl border bg-card p-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                  {i + 1}
                </span>
                <p className="text-xs font-medium">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Stats ===== */}
      <section className="border-y bg-muted/30 py-10">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 px-4 text-center sm:grid-cols-4">
          {[
            { value: "2,400+", label: "Students" },
            { value: "140+", label: "Faculty Members" },
            { value: "98%", label: "Board Pass Rate" },
            { value: "27", label: "Years of Excellence" },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-3xl font-bold text-foreground">{s.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Programs ===== */}
      <section id="programs" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight">Programs offered</h2>
          <p className="mt-2 text-muted-foreground">Session {INSTITUTE.session}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: BookOpen, name: "Secondary School", desc: "Grade 8 – Matriculation (Science & Computer Science)", seats: "Grades 8, 9 & 10" },
            { icon: FlaskConical, name: "FSc Pre-Medical", desc: "2-year intermediate program for future doctors", seats: "Year 1 intake open" },
            { icon: Trophy, name: "FSc Pre-Engineering", desc: "2-year intermediate program for engineering careers", seats: "Year 1 intake open" },
          ].map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.name} className="rounded-2xl border bg-card p-6 transition-all hover:shadow-md">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
                <p className="mt-3 text-xs font-medium text-success">{p.seats}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===== Admissions info ===== */}
      <section id="admissions" className="border-y bg-muted/30 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div className="space-y-5">
            <h2 className="text-3xl font-bold tracking-tight">How admission works</h2>
            <div className="space-y-4">
              {[
                { t: "Submit the online application", d: "Fill the form and get your application number instantly." },
                { t: "Download your admit card", d: "Once approved, your entry-test admit card is issued online." },
                { t: "Appear in the entry test", d: `${c.entryTest.date} · ${c.entryTest.time}` },
                { t: "Check the merit list & pay fee", d: "Selected candidates pay the admission fee online or by voucher." },
                { t: "Get enrolled", d: "Receive your roll number, enrollment card, and student ID." },
              ].map((s, i) => (
                <div key={s.t} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium">{s.t}</p>
                    <p className="text-sm text-muted-foreground">{s.d}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button asChild className="gap-2">
              <Link href="/apply">
                Start your application <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="rounded-2xl border bg-card p-6">
            <div className="flex items-center gap-3 border-b pb-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-info/10 text-info">
                <CalendarRange className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold">Key dates — Session {INSTITUTE.session}</p>
                <p className="text-xs text-muted-foreground">Admission schedule</p>
              </div>
            </div>
            <div className="divide-y text-sm">
              {[
                ["Applications open", "01 Jun 2026"],
                ["Last date to apply", c.lastDate],
                ["Entry test", c.entryTest.date],
                ["Merit list announcement", "25 Jul 2026"],
                ["Fee submission deadline", "30 Jul 2026"],
                ["Classes begin", "01 Aug 2026"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between py-2.5">
                  <span className="text-muted-foreground">{k}</span>
                  <span className="font-medium">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Contact / footer ===== */}
      <footer id="contact" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-primary" />
              <p className="font-semibold">{INSTITUTE.name}</p>
            </div>
            <p className="text-sm text-muted-foreground">{INSTITUTE.tagline}</p>
          </div>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {INSTITUTE.address}</p>
            <p className="flex items-center gap-2"><Phone className="h-4 w-4" /> {INSTITUTE.phone}</p>
            <p className="flex items-center gap-2"><Mail className="h-4 w-4" /> {INSTITUTE.email}</p>
          </div>
          <div className="space-y-2 text-sm">
            <Link href="/apply" className="block text-primary hover:underline">Apply for admission</Link>
            <Link href="/apply/status" className="block text-primary hover:underline">Track application</Link>
            <Link href="/portal/login" className="block text-primary hover:underline">Student / parent / teacher portal</Link>
            <Link href="/login" className="block text-primary hover:underline">Admin login</Link>
          </div>
        </div>
        <p className="mt-10 border-t pt-6 text-center text-xs text-muted-foreground">
          © 2026 {INSTITUTE.name} · Powered by EduSphere 360
        </p>
      </footer>
    </div>
  );
}
