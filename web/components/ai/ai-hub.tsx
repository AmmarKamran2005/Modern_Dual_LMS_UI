"use client";

import * as React from "react";
import {
  Sparkles,
  Send,
  TrendingDown,
  TrendingUp,
  DollarSign,
  UserCog,
  FileQuestion,
  FileText,
  MessageSquareText,
  CalendarRange,
  ScanLine,
  Bot,
  ArrowRight,
} from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AiInsights } from "@/components/dashboard/ai-insights";

const modules = [
  { name: "Student Risk Prediction", desc: "Flag at-risk students early", icon: TrendingDown, tone: "text-destructive bg-destructive/10" },
  { name: "Dropout Prediction", desc: "Forecast & prevent churn", icon: TrendingDown, tone: "text-warning bg-warning/15" },
  { name: "Revenue Forecasting", desc: "Project next 1–3 months", icon: DollarSign, tone: "text-success bg-success/10" },
  { name: "Teacher Insights", desc: "Effectiveness & coaching tips", icon: UserCog, tone: "text-info bg-info/10" },
  { name: "Question Generator", desc: "By topic, difficulty & type", icon: FileQuestion, tone: "text-primary bg-primary/10" },
  { name: "Paper Generator", desc: "Full papers from a blueprint", icon: FileText, tone: "text-violet-500 bg-violet-500/10" },
  { name: "Report Card Comments", desc: "Personalized remarks (EN/UR)", icon: MessageSquareText, tone: "text-primary bg-primary/10" },
  { name: "Study Planner", desc: "Personalized student plans", icon: CalendarRange, tone: "text-info bg-info/10" },
  { name: "CV Screening", desc: "Rank job applicants", icon: ScanLine, tone: "text-success bg-success/10" },
];

const suggestions = [
  "Which branch has the worst collection this month?",
  "Show students at risk of dropping out",
  "Forecast next month's revenue",
  "Who are my top-performing teachers?",
];

export function AiHub() {
  const [query, setQuery] = React.useState("");

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="AI Insights" description="Your education intelligence co-pilot — powered by EduSphere AI." />

      {/* Ask bar */}
      <Card className="overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-primary via-violet-500 to-info" />
        <CardContent className="space-y-4 p-6">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-violet-500 text-white">
              <Bot className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold">Ask EduSphere</p>
              <p className="text-xs text-muted-foreground">Ask anything about your data in plain English or Urdu</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. Which branch is bleeding money this month?"
              className="h-11"
            />
            <Button size="lg" className="gap-2"><Send className="h-4 w-4" /> Ask</Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => setQuery(s)}
                className="rounded-full border bg-muted/40 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
              >
                {s}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <AiInsights />
        </div>

        <div className="space-y-3 lg:col-span-2">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <h2 className="text-sm font-semibold">AI Modules</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {modules.map((m) => {
              const Icon = m.icon;
              return (
                <Card key={m.name} className="group cursor-pointer p-4 transition-all hover:-translate-y-0.5 hover:shadow-md">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${m.tone}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="mt-3 text-sm font-medium">{m.name}</p>
                  <p className="text-xs text-muted-foreground">{m.desc}</p>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                    Open <ArrowRight className="h-3 w-3" />
                  </span>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
