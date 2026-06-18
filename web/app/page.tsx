import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  GraduationCap,
  School,
  Wallet,
  CalendarCheck,
  MessageSquare,
  BarChart3,
  ShieldCheck,
  FileText,
  Users,
  Check,
  Star,
  Building2,
  Zap,
  Brain,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MarketingNav } from "@/components/marketing/marketing-nav";
import { MarketingFooter } from "@/components/marketing/marketing-footer";
import { HeroMockup } from "@/components/marketing/hero-mockup";
import { cn } from "@/lib/utils";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <MarketingNav />

      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-[#0a0f1f] pt-32 pb-24 text-white">
        {/* gradient mesh */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 top-0 h-[28rem] w-[28rem] rounded-full bg-primary/30 blur-[120px]" />
          <div className="absolute right-0 top-20 h-[24rem] w-[24rem] rounded-full bg-violet-600/25 blur-[120px]" />
          <div className="absolute bottom-0 left-1/3 h-[20rem] w-[20rem] rounded-full bg-info/20 blur-[120px]" />
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
              backgroundSize: "56px 56px",
            }}
          />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="space-y-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-violet-300" />
              Coaching + School ERP · AI-powered · Made for Pakistan
            </div>

            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Run your{" "}
              <span className="bg-gradient-to-r from-indigo-300 via-violet-300 to-sky-300 bg-clip-text text-transparent">
                coaching
              </span>{" "}
              and your{" "}
              <span className="bg-gradient-to-r from-emerald-300 to-teal-200 bg-clip-text text-transparent">
                school
              </span>{" "}
              from one screen.
            </h1>

            <p className="max-w-xl text-lg text-white/60">
              EduSphere 360 is the all-in-one platform for multi-branch academies and
              schools — admissions, fees, attendance, exams, WhatsApp, and AI insights.
              One login. Every branch. Total control.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button size="lg" asChild className="gap-2 text-base">
                <Link href="/register">
                  Start free trial <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-white/20 bg-white/5 text-base text-white hover:bg-white/10 hover:text-white"
              >
                <Link href="/login">Live demo</Link>
              </Button>
            </div>

            <div className="flex items-center gap-6 pt-2 text-sm text-white/50">
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-400" /> 14-day free trial
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-400" /> No credit card
              </span>
            </div>
          </div>

          <div className="lg:pl-6">
            <HeroMockup />
          </div>
        </div>

        {/* trust strip */}
        <div className="relative mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-6 text-center text-xs font-medium uppercase tracking-widest text-white/40">
            Trusted by 120+ academies &amp; schools across Pakistan
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-60">
            {["Falcon Education", "STEP Academy", "Beaconhouse", "Punjab Group", "KIPS", "Allied Schools"].map(
              (n) => (
                <span key={n} className="text-base font-semibold text-white/70">
                  {n}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* ===== STATS BAND ===== */}
      <section className="border-b border-border bg-background py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { value: "120+", label: "Academies & Schools" },
            { value: "85,000+", label: "Students Managed" },
            { value: "₨ 2.4B", label: "Fees Processed" },
            { value: "99.9%", label: "Uptime SLA" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {s.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== SOLUTIONS / DUAL ENGINE ===== */}
      <section id="solutions" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Two products, one platform"
            title="Built for both ways you teach"
            subtitle="Switch between Coaching and School modes in one click. Shared finance, communication, HR, and AI underneath."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <SolutionCard
              icon={GraduationCap}
              gradient="from-indigo-500 to-violet-500"
              eyebrow="Coaching / Academy"
              title="Run on batches, not classrooms"
              points={[
                "Admissions CRM with lead pipeline",
                "Batch management — subject × teacher × shift",
                "Mock & entry tests, OMR, merit lists",
                "Fee plans, installments & defaulter alerts",
              ]}
            />
            <SolutionCard
              icon={School}
              gradient="from-emerald-500 to-teal-500"
              eyebrow="School / College"
              title="One ERP for the whole campus"
              points={[
                "Classes, sections & academic sessions",
                "Timetable engine with clash detection",
                "Exams, result cards & grading",
                "Transport, library, hostel & parent portal",
              ]}
            />
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section id="features" className="border-y border-border bg-muted/30 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Everything in one place"
            title="The complete education operating system"
            subtitle="From the front desk to the owner's office — every workflow your education business runs on."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Users, title: "Admissions & CRM", desc: "Capture leads, follow up, and convert walk-ins to enrollments in under a minute.", tint: "text-indigo-500 bg-indigo-500/10" },
              { icon: Wallet, title: "Fees & Accounting", desc: "Counter collection, partial payments, JazzCash/Easypaisa, and defaulter automation.", tint: "text-emerald-500 bg-emerald-500/10" },
              { icon: CalendarCheck, title: "Attendance", desc: "Digital roll-call with instant WhatsApp absent alerts to parents.", tint: "text-sky-500 bg-sky-500/10" },
              { icon: FileText, title: "Exams & OMR", desc: "MCQ, subjective, OMR & mock tests with auto-grading and merit lists.", tint: "text-amber-500 bg-amber-500/10" },
              { icon: MessageSquare, title: "Communication Hub", desc: "WhatsApp, SMS & email — broadcasts, templates, and smart automations.", tint: "text-violet-500 bg-violet-500/10" },
              { icon: Brain, title: "AI Insights", desc: "Dropout prediction, revenue forecasting, paper generation, and report comments.", tint: "text-rose-500 bg-rose-500/10" },
            ].map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="group rounded-2xl border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className={cn("inline-flex h-11 w-11 items-center justify-center rounded-xl", f.tint)}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== LOCALIZATION BAND ===== */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="space-y-6">
              <Badge variant="default" className="gap-1.5">
                <Building2 className="h-3.5 w-3.5" /> Localized for Pakistan
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Built the way Pakistani institutes actually run
              </h2>
              <p className="text-muted-foreground">
                Not a generic ERP forced to fit. EduSphere 360 speaks your market —
                from fee challans to WhatsApp-first parent communication.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  "PKR currency & fee vouchers",
                  "Urdu & English (RTL ready)",
                  "WhatsApp Business API native",
                  "JazzCash & Easypaisa payments",
                  "MDCAT / ECAT / FSc patterns",
                  "Local support team",
                ].map((p) => (
                  <div key={p} className="flex items-center gap-2 text-sm">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-success/15 text-success">
                      <Check className="h-3 w-3" />
                    </span>
                    {p}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: Zap, title: "60-second admissions", desc: "Keyboard-first front desk", tint: "text-amber-500 bg-amber-500/10" },
                { icon: MessageSquare, title: "Auto WhatsApp", desc: "Absent · fee · result alerts", tint: "text-emerald-500 bg-emerald-500/10" },
                { icon: ShieldCheck, title: "Bank-grade audit", desc: "Every rupee tracked", tint: "text-indigo-500 bg-indigo-500/10" },
                { icon: BarChart3, title: "Owner X-ray", desc: "All branches at a glance", tint: "text-violet-500 bg-violet-500/10" },
              ].map((c) => {
                const Icon = c.icon;
                return (
                  <div key={c.title} className="rounded-2xl border bg-card p-5">
                    <span className={cn("inline-flex h-10 w-10 items-center justify-center rounded-lg", c.tint)}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <p className="mt-3 font-semibold">{c.title}</p>
                    <p className="text-sm text-muted-foreground">{c.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section id="reviews" className="border-y border-border bg-muted/30 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Loved by owners"
            title="Directors don't go back to spreadsheets"
            subtitle=""
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              { quote: "I run an academy and a school. EduSphere is the first system that handles both without making me log in twice.", name: "Faisal Abbas", role: "Director, Falcon Education · Lahore" },
              { quote: "Fee collection jumped 14% in two months. The WhatsApp defaulter reminders basically pay for the software.", name: "Sadia Rauf", role: "Owner, STEP Academy · Karachi" },
              { quote: "The owner dashboard tells me which branch is bleeding before the month even ends. Game changer.", name: "Imran Qureshi", role: "CEO, Apex Group · Islamabad" },
            ].map((t) => (
              <div key={t.name} className="rounded-2xl border bg-card p-6">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-foreground">"{t.quote}"</p>
                <div className="mt-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                    {t.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                  <div>
                    <p className="text-sm font-medium">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRICING ===== */}
      <section id="pricing" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Simple pricing"
            title="Plans that scale with your branches"
            subtitle="Start free. Upgrade when you grow. No lock-in, local billing in PKR."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              { name: "Starter", price: "₨ 15,000", period: "/mo", desc: "Single branch academies", features: ["1 branch / campus", "Up to 500 students", "Admissions, fees & attendance", "WhatsApp alerts", "Email support"], featured: false },
              { name: "Growth", price: "₨ 45,000", period: "/mo", desc: "Multi-branch businesses", features: ["Up to 5 branches", "Up to 8,000 students", "All modules + exams & OMR", "AI insights & forecasting", "Priority support"], featured: true },
              { name: "Enterprise", price: "Custom", period: "", desc: "Large networks & groups", features: ["Unlimited branches", "Unlimited students", "White-label & SSO", "Dedicated success manager", "Data residency options"], featured: false },
            ].map((p) => (
              <div
                key={p.name}
                className={cn(
                  "relative rounded-2xl border bg-card p-7 transition-all",
                  p.featured
                    ? "border-primary shadow-xl ring-1 ring-primary/20 lg:-translate-y-2"
                    : "hover:shadow-md"
                )}
              >
                {p.featured && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">Most popular</Badge>
                )}
                <p className="text-sm font-medium text-muted-foreground">{p.name}</p>
                <div className="mt-2 flex items-end gap-1">
                  <span className="text-4xl font-bold tracking-tight">{p.price}</span>
                  <span className="mb-1 text-sm text-muted-foreground">{p.period}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
                <Button
                  asChild
                  variant={p.featured ? "default" : "outline"}
                  className="mt-5 w-full"
                >
                  <Link href="/register">
                    {p.name === "Enterprise" ? "Contact sales" : "Start free trial"}
                  </Link>
                </Button>
                <ul className="mt-6 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 shrink-0 text-success" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[#0a0f1f] px-8 py-16 text-center text-white">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-primary/30 blur-[100px]" />
            <div className="absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-violet-600/25 blur-[100px]" />
          </div>
          <div className="relative space-y-6">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to run your institute like a CEO?
            </h2>
            <p className="mx-auto max-w-xl text-white/60">
              Join 120+ academies and schools already growing with EduSphere 360.
              Set up in minutes — see your whole business in one place.
            </p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Button size="lg" asChild className="gap-2 text-base">
                <Link href="/register">
                  Start your free trial <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-white/20 bg-white/5 text-base text-white hover:bg-white/10 hover:text-white"
              >
                <Link href="/login">Explore the live demo</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}

function SectionHeading({
  badge,
  title,
  subtitle,
}: {
  badge: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Badge variant="default" className="mb-4">{badge}</Badge>
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

function SolutionCard({
  icon: Icon,
  gradient,
  eyebrow,
  title,
  points,
}: {
  icon: typeof GraduationCap;
  gradient: string;
  eyebrow: string;
  title: string;
  points: string[];
}) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border bg-card p-8 transition-all hover:shadow-xl">
      <div className={cn("absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gradient-to-br opacity-10 blur-2xl transition-opacity group-hover:opacity-20", gradient)} />
      <span className={cn("inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md", gradient)}>
        <Icon className="h-7 w-7" />
      </span>
      <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {eyebrow}
      </p>
      <h3 className="mt-1 text-2xl font-bold tracking-tight">{title}</h3>
      <ul className="mt-5 space-y-3">
        {points.map((p) => (
          <li key={p} className="flex items-center gap-2.5 text-sm">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-success/15 text-success">
              <Check className="h-3 w-3" />
            </span>
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}
