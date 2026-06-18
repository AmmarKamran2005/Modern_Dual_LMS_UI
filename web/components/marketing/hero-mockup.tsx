import {
  Wallet,
  Users,
  TrendingUp,
  GraduationCap,
  Sparkles,
  CircleDot,
} from "lucide-react";

const bars = [42, 58, 50, 66, 72, 64, 80, 76, 88, 92, 85, 96];

export function HeroMockup() {
  return (
    <div className="relative">
      {/* glow */}
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-primary/30 via-violet-500/20 to-info/20 blur-2xl" />

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1326] shadow-2xl ring-1 ring-white/5">
        {/* window chrome */}
        <div className="flex items-center gap-2 border-b border-white/5 bg-white/[0.03] px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-rose-400/80" />
          <span className="h-3 w-3 rounded-full bg-amber-400/80" />
          <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
          <div className="ml-3 flex items-center gap-1.5 rounded-md bg-white/5 px-2.5 py-1 text-[11px] text-white/40">
            <CircleDot className="h-3 w-3" /> app.edusphere360.pk/dashboard
          </div>
          <div className="ml-auto flex items-center gap-1 rounded-full bg-white/5 px-2 py-1 text-[10px] font-medium text-white/60">
            <GraduationCap className="h-3 w-3 text-violet-300" /> Coaching
          </div>
        </div>

        <div className="space-y-4 p-5">
          {/* greeting */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-white">Good morning, Bilal</p>
              <p className="text-[11px] text-white/40">Falcon Education Network · 5 branches</p>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-violet-500/20 px-2 py-1 text-[10px] font-medium text-violet-200">
              <Sparkles className="h-3 w-3" /> 3 AI insights
            </span>
          </div>

          {/* KPI tiles */}
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { icon: Wallet, label: "Revenue", value: "₨ 4.82Cr", up: "+12%", tint: "text-indigo-300 bg-indigo-500/15" },
              { icon: Users, label: "Students", value: "6,248", up: "+5.8%", tint: "text-emerald-300 bg-emerald-500/15" },
              { icon: TrendingUp, label: "Collection", value: "87.6%", up: "+3.1%", tint: "text-sky-300 bg-sky-500/15" },
            ].map((k) => {
              const Icon = k.icon;
              return (
                <div key={k.label} className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
                  <span className={`mb-2 inline-flex h-7 w-7 items-center justify-center rounded-lg ${k.tint}`}>
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <p className="text-[10px] text-white/40">{k.label}</p>
                  <p className="text-sm font-semibold text-white">{k.value}</p>
                  <p className="text-[10px] font-medium text-emerald-300">{k.up}</p>
                </div>
              );
            })}
          </div>

          {/* chart */}
          <div className="rounded-xl border border-white/5 bg-white/[0.03] p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-[11px] font-medium text-white/70">Revenue trend</p>
              <p className="text-[10px] text-white/40">Coaching vs School</p>
            </div>
            <div className="flex h-24 items-end gap-1.5">
              {bars.map((h, i) => (
                <div key={i} className="flex flex-1 flex-col justify-end gap-0.5">
                  <div
                    className="w-full rounded-sm bg-gradient-to-t from-indigo-500 to-violet-400"
                    style={{ height: `${h}%` }}
                  />
                  <div
                    className="w-full rounded-sm bg-emerald-400/60"
                    style={{ height: `${h * 0.5}%` }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* floating AI card */}
      <div className="absolute -bottom-5 -left-5 hidden w-52 rounded-xl border border-white/10 bg-[#141b30] p-3 shadow-xl sm:block">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-violet-500 text-white">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <p className="text-[11px] font-medium text-white">AI forecast</p>
        </div>
        <p className="mt-1.5 text-[10px] leading-relaxed text-white/50">
          Next month: <span className="font-semibold text-emerald-300">₨ 5.4Cr</span> (±6%), up 8% on enrollment momentum.
        </p>
      </div>
    </div>
  );
}
