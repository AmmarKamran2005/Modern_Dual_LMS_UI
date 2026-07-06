import { Logo } from "@/components/layout/logo";
import { Star } from "lucide-react";

const stats = [
  { value: "120+", label: "Academies & Schools" },
  { value: "85K+", label: "Students Managed" },
  { value: "₨ 2.4B", label: "Fees Processed" },
];

export function AuthBrandPanel() {
  return (
    <div className="relative hidden overflow-hidden bg-[#0a0f1f] lg:flex lg:flex-col lg:justify-between lg:p-12">
      {/* Decorative gradient mesh */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-primary/30 blur-3xl" />
        <div className="absolute -bottom-32 -right-16 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute right-1/3 top-1/3 h-64 w-64 rounded-full bg-info/10 blur-3xl" />
      </div>

      <div className="relative">
        <Logo className="[&_span]:text-white [&_span:last-child]:text-white/60" />
      </div>

      <div className="relative space-y-8">
        <blockquote className="space-y-4">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-warning text-warning" />
            ))}
          </div>
          <p className="text-2xl font-medium leading-relaxed text-white">
            "We run a coaching academy and a school from one login now. Owner
            dashboard tells me exactly where the money and the risk are — every
            morning, in five seconds."
          </p>
          <footer className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-white">
              FA
            </div>
            <div>
              <p className="text-sm font-medium text-white">Faisal Abbas</p>
              <p className="text-sm text-white/60">
                Director, Falcon Education Network · Lahore
              </p>
            </div>
          </footer>
        </blockquote>

        <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-2xl font-semibold text-white">{s.value}</p>
              <p className="text-xs text-white/50">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
