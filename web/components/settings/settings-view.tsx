"use client";

import * as React from "react";
import {
  Building2,
  MapPin,
  CalendarRange,
  ShieldCheck,
  CreditCard,
  Plug,
  Check,
  Plus,
  type LucideIcon,
} from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { branches } from "@/lib/mock-data";

type Section = "org" | "locations" | "sessions" | "roles" | "billing" | "integrations";

const nav: { id: Section; label: string; icon: LucideIcon }[] = [
  { id: "org", label: "Organization", icon: Building2 },
  { id: "locations", label: "Locations", icon: MapPin },
  { id: "sessions", label: "Academic Sessions", icon: CalendarRange },
  { id: "roles", label: "Roles & Permissions", icon: ShieldCheck },
  { id: "billing", label: "Billing & Plan", icon: CreditCard },
  { id: "integrations", label: "Integrations", icon: Plug },
];

const roles = [
  { name: "Owner / Director", users: 1, scope: "All locations · all modes" },
  { name: "Branch / Campus Admin", users: 5, scope: "Assigned location" },
  { name: "Front Desk Officer", users: 8, scope: "Reception · admissions" },
  { name: "Accountant", users: 3, scope: "Finance · payroll" },
  { name: "Teacher", users: 142, scope: "Own batches / classes" },
];

const integrations = [
  { name: "WhatsApp Business", desc: "Send alerts, reminders & receipts", connected: true },
  { name: "JazzCash", desc: "Collect online payments", connected: true },
  { name: "Easypaisa", desc: "Mobile wallet payments", connected: true },
  { name: "SMS Gateway", desc: "OTP & fallback alerts", connected: true },
  { name: "Stripe", desc: "Card payments (international)", connected: false },
  { name: "Google Workspace", desc: "SSO & calendar sync", connected: false },
];

export function SettingsView() {
  const [section, setSection] = React.useState<Section>("org");

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Settings" description="Manage your organization, locations, roles, and integrations." />

      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
        {/* Section nav */}
        <nav className="flex gap-1 overflow-x-auto lg:flex-col">
          {nav.map((n) => {
            const Icon = n.icon;
            return (
              <button
                key={n.id}
                onClick={() => setSection(n.id)}
                className={cn(
                  "flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  section === n.id
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {n.label}
              </button>
            );
          })}
        </nav>

        {/* Content */}
        <div className="space-y-6">
          {section === "org" && <OrgSection />}
          {section === "locations" && <LocationsSection />}
          {section === "sessions" && <SessionsSection />}
          {section === "roles" && <RolesSection />}
          {section === "billing" && <BillingSection />}
          {section === "integrations" && <IntegrationsSection />}
        </div>
      </div>
    </div>
  );
}

function OrgSection() {
  return (
    <Card>
      <CardHeader><CardTitle className="text-base">Organization profile</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-violet-500 text-xl font-bold text-white">F</div>
          <Button variant="outline" size="sm">Change logo</Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2"><Label>Organization name</Label><Input defaultValue="Falcon Education Network" /></div>
          <div className="space-y-2"><Label>Contact email</Label><Input defaultValue="contact@falcon.pk" /></div>
          <div className="space-y-2"><Label>Currency</Label><Input defaultValue="PKR (₨)" /></div>
          <div className="space-y-2"><Label>Timezone</Label><Input defaultValue="Asia/Karachi (GMT+5)" /></div>
          <div className="space-y-2"><Label>Primary language</Label><Input defaultValue="English / اردو" /></div>
          <div className="space-y-2"><Label>Fiscal year start</Label><Input defaultValue="July" /></div>
        </div>
        <Separator />
        <div className="flex justify-end gap-2">
          <Button variant="outline">Cancel</Button>
          <Button>Save changes</Button>
        </div>
      </CardContent>
    </Card>
  );
}

function LocationsSection() {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle className="text-base">Branches & Campuses</CardTitle>
        <Button size="sm" className="gap-1.5"><Plus className="h-4 w-4" /> Add location</Button>
      </CardHeader>
      <CardContent className="space-y-2">
        {branches.map((b) => (
          <div key={b.id} className="flex items-center gap-3 rounded-lg border p-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <MapPin className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium">{b.name}</p>
                <Badge variant={b.type === "coaching" ? "default" : "info"} className="uppercase text-[9px]">{b.type}</Badge>
              </div>
              <p className="text-xs text-muted-foreground">{b.city} · {b.students} students</p>
            </div>
            <Button variant="ghost" size="sm">Manage</Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function SessionsSection() {
  const sessions = [
    { name: "2025–2026", terms: "Term 1, 2, 3", status: "Active" },
    { name: "2024–2025", terms: "Term 1, 2, 3", status: "Archived" },
  ];
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle className="text-base">Academic sessions</CardTitle>
        <Button size="sm" className="gap-1.5"><Plus className="h-4 w-4" /> New session</Button>
      </CardHeader>
      <CardContent className="space-y-2">
        {sessions.map((s) => (
          <div key={s.name} className="flex items-center gap-3 rounded-lg border p-3">
            <CalendarRange className="h-5 w-5 text-muted-foreground" />
            <div className="flex-1">
              <p className="text-sm font-medium">{s.name}</p>
              <p className="text-xs text-muted-foreground">{s.terms}</p>
            </div>
            <Badge variant={s.status === "Active" ? "success" : "secondary"}>{s.status}</Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function RolesSection() {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle className="text-base">Roles & permissions</CardTitle>
        <Button size="sm" className="gap-1.5"><Plus className="h-4 w-4" /> Custom role</Button>
      </CardHeader>
      <CardContent className="space-y-2">
        {roles.map((r) => (
          <div key={r.name} className="flex items-center gap-3 rounded-lg border p-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <p className="text-sm font-medium">{r.name}</p>
              <p className="text-xs text-muted-foreground">{r.scope}</p>
            </div>
            <Badge variant="secondary">{r.users} users</Badge>
            <Button variant="ghost" size="sm">Edit</Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function BillingSection() {
  return (
    <div className="space-y-6">
      <Card className="overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-primary to-violet-500" />
        <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Badge variant="default" className="mb-2">Pro Plan</Badge>
            <p className="text-2xl font-semibold">₨ 45,000<span className="text-sm font-normal text-muted-foreground">/month</span></p>
            <p className="text-sm text-muted-foreground">5 branches · up to 8,000 students · all modules</p>
          </div>
          <div className="flex flex-col gap-2">
            <Button>Upgrade plan</Button>
            <Button variant="outline">Manage billing</Button>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle className="text-base">Usage this month</CardTitle></CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "Students", value: "6,248 / 8,000", pct: 78 },
            { label: "WhatsApp credits", value: "12,400 / 20,000", pct: 62 },
            { label: "Storage", value: "34 / 100 GB", pct: 34 },
          ].map((u) => (
            <div key={u.label} className="space-y-2">
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">{u.label}</span><span className="font-medium">{u.value}</span></div>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary" style={{ width: `${u.pct}%` }} />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function IntegrationsSection() {
  return (
    <Card>
      <CardHeader><CardTitle className="text-base">Integrations</CardTitle></CardHeader>
      <CardContent className="grid gap-3 sm:grid-cols-2">
        {integrations.map((i) => (
          <div key={i.name} className="flex items-center gap-3 rounded-lg border p-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-muted-foreground">
              <Plug className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <p className="text-sm font-medium">{i.name}</p>
              <p className="text-xs text-muted-foreground">{i.desc}</p>
            </div>
            {i.connected ? (
              <Badge variant="success" className="gap-1"><Check className="h-3 w-3" /> Connected</Badge>
            ) : (
              <Button variant="outline" size="sm">Connect</Button>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
