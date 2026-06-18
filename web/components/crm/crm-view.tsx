"use client";

import * as React from "react";
import {
  UserPlus,
  Target,
  TrendingUp,
  Trophy,
  Phone,
  MessageSquare,
  Plus,
  Flame,
} from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn, formatPKR, getInitials } from "@/lib/utils";
import { getLeads, stageMeta, type Lead } from "@/lib/mock-leads";
import type { Mode } from "@/lib/types";

export function CrmView({ mode }: { mode: Mode }) {
  const leads = React.useMemo(() => getLeads(mode), [mode]);
  const title = mode === "coaching" ? "Admissions CRM" : "Admissions Pipeline";

  const stats = {
    total: leads.length,
    won: leads.filter((l) => l.stage === "won").length,
    pipeline: leads.filter((l) => l.stage !== "won").reduce((s, l) => s + l.value, 0),
    conversion: Math.round((leads.filter((l) => l.stage === "won").length / leads.length) * 100),
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title={title} description="Track leads from inquiry to enrollment.">
        <Button className="gap-2"><Plus className="h-4 w-4" /> Add Lead</Button>
      </PageHeader>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Active Leads" value={stats.total.toString()} icon={Target} intent="primary" />
        <StatCard label="Won this month" value={stats.won.toString()} icon={Trophy} intent="success" />
        <StatCard label="Pipeline Value" value={formatPKR(stats.pipeline, { compact: true })} icon={TrendingUp} intent="info" />
        <StatCard label="Conversion" value={`${stats.conversion}%`} icon={UserPlus} intent="warning" />
      </div>

      {/* Kanban */}
      <div className="flex gap-4 overflow-x-auto pb-4">
        {stageMeta.map((stage) => {
          const items = leads.filter((l) => l.stage === stage.id);
          const value = items.reduce((s, l) => s + l.value, 0);
          return (
            <div key={stage.id} className="w-72 shrink-0">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={cn("h-2.5 w-2.5 rounded-full", stage.accent)} />
                  <span className="text-sm font-medium">{stage.label}</span>
                  <Badge variant="secondary" className="h-5">{items.length}</Badge>
                </div>
                <span className="text-xs text-muted-foreground">{formatPKR(value, { compact: true })}</span>
              </div>
              <div className="space-y-2.5">
                {items.map((lead) => (
                  <LeadCard key={lead.id} lead={lead} />
                ))}
                {items.length === 0 && (
                  <div className="rounded-lg border border-dashed py-8 text-center text-xs text-muted-foreground">
                    No leads
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LeadCard({ lead }: { lead: Lead }) {
  return (
    <div className="group cursor-pointer rounded-lg border bg-card p-3 shadow-sm transition-all hover:border-primary/40 hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <Avatar className="h-8 w-8"><AvatarFallback className="text-[10px]">{getInitials(lead.name)}</AvatarFallback></Avatar>
          <div>
            <p className="text-sm font-medium leading-tight">{lead.name}</p>
            <p className="text-xs text-muted-foreground">{lead.program}</p>
          </div>
        </div>
        {lead.score >= 75 && (
          <span title="Hot lead" className="flex items-center gap-0.5 rounded bg-destructive/10 px-1.5 py-0.5 text-[10px] font-medium text-destructive">
            <Flame className="h-3 w-3" /> {lead.score}
          </span>
        )}
      </div>
      <div className="mt-2.5 flex items-center gap-2">
        <Badge variant="secondary" className="font-normal">{lead.source}</Badge>
        <span className="text-xs font-medium tabular-nums text-muted-foreground">{formatPKR(lead.value, { compact: true })}</span>
      </div>
      <div className="mt-2.5 flex items-center justify-between border-t pt-2.5">
        <span className="text-[11px] text-muted-foreground">{lead.owner} · {lead.daysInStage}d</span>
        <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
          <Button variant="ghost" size="icon-sm"><Phone className="h-3.5 w-3.5" /></Button>
          <Button variant="ghost" size="icon-sm"><MessageSquare className="h-3.5 w-3.5" /></Button>
        </div>
      </div>
    </div>
  );
}
