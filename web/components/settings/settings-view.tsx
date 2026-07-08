"use client";

import * as React from "react";
import {
  Building2,
  CalendarRange,
  ShieldCheck,
  Plug,
  Check,
  Plus,
  GraduationCap,
  School,
  KeyRound,
  Send,
  Ban,
  type LucideIcon,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useApp } from "@/components/providers/app-provider";
import { cn } from "@/lib/utils";
import { INSTITUTE } from "@/lib/institute";

type Section = "institute" | "sessions" | "roles" | "accounts" | "integrations" | "system";

const nav: { id: Section; label: string; icon: LucideIcon }[] = [
  { id: "institute", label: "Institute Profile", icon: Building2 },
  { id: "sessions", label: "Academic Sessions", icon: CalendarRange },
  { id: "roles", label: "Roles & Permissions", icon: ShieldCheck },
  { id: "accounts", label: "Portal Accounts", icon: KeyRound },
  { id: "integrations", label: "Integrations", icon: Plug },
  { id: "system", label: "System Type", icon: GraduationCap },
];

const roles = [
  { name: "Owner / Principal", users: 1, scope: "Full access" },
  { name: "Admin Officer", users: 3, scope: "Admissions · students · timetable" },
  { name: "Accountant", users: 2, scope: "Fees · vouchers · payroll" },
  { name: "Teacher", users: 142, scope: "Own classes · attendance · marks" },
  { name: "Front Desk", users: 2, scope: "Inquiries · admissions intake" },
];

const integrations = [
  { name: "WhatsApp Business", desc: "Admission updates, absent & fee alerts", connected: true },
  { name: "JazzCash", desc: "Online fee payments", connected: true },
  { name: "Easypaisa", desc: "Online fee payments", connected: true },
  { name: "SMS Gateway", desc: "OTP & fallback alerts", connected: true },
  { name: "Bank Voucher (1-Link)", desc: "Challan-based fee collection", connected: false },
];

export function SettingsView() {
  const [section, setSection] = React.useState<Section>("institute");

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Settings"
        description="Institute profile, sessions, roles, and integrations."
      />

      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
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

        <div className="space-y-6">
          {section === "institute" && <InstituteSection />}
          {section === "sessions" && <SessionsSection />}
          {section === "roles" && <RolesSection />}
          {section === "accounts" && <AccountsSection />}
          {section === "integrations" && <IntegrationsSection />}
          {section === "system" && <SystemSection />}
        </div>
      </div>
    </div>
  );
}

function InstituteSection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Institute profile</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-violet-500 text-xl font-bold text-white">
            {INSTITUTE.shortName[0]}
          </div>
          <Button variant="outline" size="sm">Change logo</Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2"><Label>Institute name</Label><Input defaultValue={INSTITUTE.name} /></div>
          <div className="space-y-2"><Label>Tagline</Label><Input defaultValue={INSTITUTE.tagline} /></div>
          <div className="space-y-2"><Label>Phone</Label><Input defaultValue={INSTITUTE.phone} /></div>
          <div className="space-y-2"><Label>Email</Label><Input defaultValue={INSTITUTE.email} /></div>
          <div className="space-y-2 sm:col-span-2"><Label>Address</Label><Input defaultValue={INSTITUTE.address} /></div>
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

function SessionsSection() {
  const sessions = [
    { name: "2026–2027", terms: "Term 1 · Term 2 · Term 3", status: "Active" },
    { name: "2025–2026", terms: "Term 1 · Term 2 · Term 3", status: "Archived" },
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

function AccountsSection() {
  const accounts = [
    { user: "Hamza Bilal", role: "Student", username: "FCM-26-101", status: "Active", last: "Today, 8:12 AM" },
    { user: "Bilal Ahmed (Guardian)", role: "Parent", username: "+92 300 1112233", status: "Active", last: "Yesterday" },
    { user: "Areeba Siddiqui", role: "Student", username: "FCM-26-113", status: "Pending first login", last: "—" },
    { user: "Dr. Naveed Akhtar", role: "Teacher", username: "T-201", status: "Active", last: "Today, 7:55 AM" },
    { user: "Sana Javed", role: "Front Desk", username: "FD-01", status: "Active", last: "Today, 8:30 AM" },
    { user: "Rayyan Ahmed", role: "Student", username: "FCM-25-089", status: "Disabled", last: "12 Mar 2026" },
  ];
  return (
    <div className="space-y-4">
      {/* provisioning explainer */}
      <Card>
        <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <KeyRound className="h-5 w-5" />
          </span>
          <div className="text-sm">
            <p className="font-medium">How portal access is issued</p>
            <p className="text-xs text-muted-foreground">
              On enrollment the system auto-creates a <b>student</b> account (roll
              number) and a linked <b>parent</b> account (registered mobile). A
              temporary password is sent via WhatsApp/SMS; first login forces a
              password change. Staff accounts are created by the owner from Roles.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle className="text-base">Portal accounts</CardTitle>
          <Button size="sm" variant="outline" className="gap-1.5">
            <Send className="h-3.5 w-3.5" /> Resend all pending credentials
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Username</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Login</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {accounts.map((a) => (
                <TableRow key={a.username}>
                  <TableCell className="font-medium">{a.user}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{a.role}</Badge>
                  </TableCell>
                  <TableCell className="font-mono text-xs">{a.username}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        a.status === "Active"
                          ? "success"
                          : a.status === "Disabled"
                            ? "danger"
                            : "warning"
                      }
                    >
                      {a.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">{a.last}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button size="sm" variant="ghost" className="h-7 gap-1 px-2 text-xs">
                        <KeyRound className="h-3 w-3" /> Reset
                      </Button>
                      <Button size="sm" variant="ghost" className="h-7 gap-1 px-2 text-xs">
                        <Send className="h-3 w-3" /> Resend
                      </Button>
                      <Button size="sm" variant="ghost" className="h-7 gap-1 px-2 text-xs text-destructive hover:text-destructive">
                        <Ban className="h-3 w-3" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function IntegrationsSection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Integrations</CardTitle>
      </CardHeader>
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

function SystemSection() {
  const { mode, setMode } = useApp();
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">System type</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Your system was configured during setup. Changing it switches the
          academic structure (classes ⇄ batches) for the whole institute —
          owner only.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {(
            [
              { value: "school", label: "School / College", icon: School, desc: "Classes, sections, result cards" },
              { value: "coaching", label: "Coaching Academy", icon: GraduationCap, desc: "Batches, mock tests" },
            ] as const
          ).map((o) => {
            const Icon = o.icon;
            const active = mode === o.value;
            return (
              <button
                key={o.value}
                onClick={() => setMode(o.value)}
                className={cn(
                  "flex items-center gap-3 rounded-xl border p-4 text-left transition-all",
                  active
                    ? "border-primary bg-primary/5 shadow-sm"
                    : "border-input hover:border-primary/40"
                )}
              >
                <span
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-lg",
                    active ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                  )}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="flex-1">
                  <p className="text-sm font-medium">{o.label}</p>
                  <p className="text-xs text-muted-foreground">{o.desc}</p>
                </span>
                {active && <Check className="h-4 w-4 text-primary" />}
              </button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
