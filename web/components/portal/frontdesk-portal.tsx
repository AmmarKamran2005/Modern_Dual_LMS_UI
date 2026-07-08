"use client";

import * as React from "react";
import Link from "next/link";
import {
  Headset,
  LogOut,
  UserPlus,
  Phone,
  Wallet,
  Search,
  Plus,
  ClipboardList,
  DoorOpen,
  ArrowRight,
  MessageSquare,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn, formatPKR, getInitials } from "@/lib/utils";
import { INSTITUTE } from "@/lib/institute";
import { getStudents } from "@/lib/mock-students";

interface Inquiry {
  id: string;
  name: string;
  phone: string;
  interest: string;
  time: string;
  status: "new" | "guided" | "applied";
}

interface Visitor {
  id: string;
  name: string;
  purpose: string;
  meeting: string;
  timeIn: string;
  timeOut?: string;
}

const seedInquiries: Inquiry[] = [
  { id: "q1", name: "Mrs. Samina Khalid", phone: "+92 300 5551122", interest: "Grade 8 admission", time: "9:40 AM", status: "applied" },
  { id: "q2", name: "Adeel Raza", phone: "+92 321 4443311", interest: "FSc Pre-Medical", time: "10:15 AM", status: "guided" },
  { id: "q3", name: "Kashif Mahmood", phone: "+92 333 2229988", interest: "Fee structure — Grade 10", time: "11:05 AM", status: "new" },
];

const seedVisitors: Visitor[] = [
  { id: "v1", name: "Imran Ahmed", purpose: "Meet class teacher (PTM)", meeting: "Ms. Nadia Khan", timeIn: "9:20 AM", timeOut: "9:55 AM" },
  { id: "v2", name: "Courier — TCS", purpose: "Document delivery", meeting: "Admin office", timeIn: "10:30 AM", timeOut: "10:35 AM" },
  { id: "v3", name: "Mrs. Rubina Aslam", purpose: "Fee discussion", meeting: "Accounts office", timeIn: "11:20 AM" },
];

export function FrontdeskPortal() {
  const [inquiries, setInquiries] = React.useState(seedInquiries);
  const [visitors, setVisitors] = React.useState(seedVisitors);
  const [iName, setIName] = React.useState("");
  const [iPhone, setIPhone] = React.useState("");
  const [iInterest, setIInterest] = React.useState("");
  const [vName, setVName] = React.useState("");
  const [vPurpose, setVPurpose] = React.useState("");
  const [vMeeting, setVMeeting] = React.useState("");
  const [query, setQuery] = React.useState("");

  const students = getStudents("school");
  const matches = query.length >= 2
    ? students.filter((s) =>
        `${s.name} ${s.rollNo} ${s.phone}`.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5)
    : [];

  const addInquiry = () => {
    if (!iName || !iPhone) return;
    setInquiries((prev) => [
      {
        id: `q${prev.length + 10}`,
        name: iName,
        phone: iPhone,
        interest: iInterest || "General inquiry",
        time: new Date().toLocaleTimeString("en-PK", { hour: "numeric", minute: "2-digit" }),
        status: "new",
      },
      ...prev,
    ]);
    setIName(""); setIPhone(""); setIInterest("");
  };

  const addVisitor = () => {
    if (!vName || !vPurpose) return;
    setVisitors((prev) => [
      {
        id: `v${prev.length + 10}`,
        name: vName,
        purpose: vPurpose,
        meeting: vMeeting || "Admin office",
        timeIn: new Date().toLocaleTimeString("en-PK", { hour: "numeric", minute: "2-digit" }),
      },
      ...prev,
    ]);
    setVName(""); setVPurpose(""); setVMeeting("");
  };

  const markOut = (id: string) =>
    setVisitors((prev) =>
      prev.map((v) =>
        v.id === id && !v.timeOut
          ? { ...v, timeOut: new Date().toLocaleTimeString("en-PK", { hour: "numeric", minute: "2-digit" }) }
          : v
      )
    );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* identity header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Headset className="h-7 w-7" />
          </span>
          <div>
            <p className="text-xs text-muted-foreground">Front Desk Portal</p>
            <h1 className="text-xl font-semibold leading-tight">Reception — Sana Javed</h1>
            <p className="text-sm text-muted-foreground">
              {INSTITUTE.name} · Staff FD-01
            </p>
          </div>
        </div>
        <Button variant="outline" size="sm" asChild className="gap-1.5 self-start sm:self-auto">
          <Link href="/portal/login">
            <LogOut className="h-4 w-4" /> Logout
          </Link>
        </Button>
      </div>

      {/* today */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Inquiries Today", value: inquiries.length.toString(), icon: Phone, tone: "text-primary bg-primary/10" },
          { label: "Applications Started", value: "4", icon: UserPlus, tone: "text-info bg-info/10" },
          { label: "Counter Collection", value: formatPKR(86000, { compact: true }), icon: Wallet, tone: "text-success bg-success/10" },
          { label: "Visitors In", value: visitors.filter((v) => !v.timeOut).length.toString(), icon: DoorOpen, tone: "text-warning bg-warning/15" },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} className="p-4">
              <span className={cn("mb-3 flex h-9 w-9 items-center justify-center rounded-lg", s.tone)}>
                <Icon className="h-4 w-4" />
              </span>
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="text-lg font-semibold">{s.value}</p>
            </Card>
          );
        })}
      </div>

      <Tabs defaultValue="inquiries">
        <TabsList className="flex-wrap">
          <TabsTrigger value="inquiries">Inquiries</TabsTrigger>
          <TabsTrigger value="visitors">Visitor Log</TabsTrigger>
          <TabsTrigger value="counter">Student Lookup</TabsTrigger>
        </TabsList>

        {/* ---------- Inquiries ---------- */}
        <TabsContent value="inquiries" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Log a walk-in inquiry</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-[1fr_1fr_1fr_auto]">
              <div className="space-y-1.5">
                <Label>Name</Label>
                <Input value={iName} onChange={(e) => setIName(e.target.value)} placeholder="Visitor name" />
              </div>
              <div className="space-y-1.5">
                <Label>Phone</Label>
                <Input value={iPhone} onChange={(e) => setIPhone(e.target.value)} placeholder="+92 3XX XXXXXXX" />
              </div>
              <div className="space-y-1.5">
                <Label>Interested in</Label>
                <Input value={iInterest} onChange={(e) => setIInterest(e.target.value)} placeholder="Grade 9 admission" />
              </div>
              <div className="flex items-end">
                <Button onClick={addInquiry} className="gap-1.5">
                  <Plus className="h-4 w-4" /> Add
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <CardTitle className="text-base">Today's inquiries</CardTitle>
              <Button size="sm" variant="outline" asChild className="gap-1.5">
                <Link href="/apply">
                  <UserPlus className="h-3.5 w-3.5" /> Start application for visitor
                </Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-2">
              {inquiries.map((q) => (
                <div key={q.id} className="flex items-center gap-3 rounded-lg border p-3">
                  <Avatar className="h-9 w-9">
                    <AvatarFallback>{getInitials(q.name)}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{q.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {q.interest} · {q.phone} · {q.time}
                    </p>
                  </div>
                  <Badge
                    variant={q.status === "applied" ? "success" : q.status === "guided" ? "info" : "warning"}
                  >
                    {q.status === "applied" ? "Applied" : q.status === "guided" ? "Guided" : "New"}
                  </Badge>
                  <Button size="sm" variant="ghost" className="gap-1">
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">WhatsApp</span>
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------- Visitors ---------- */}
        <TabsContent value="visitors" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Check in a visitor</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-[1fr_1fr_1fr_auto]">
              <div className="space-y-1.5">
                <Label>Name</Label>
                <Input value={vName} onChange={(e) => setVName(e.target.value)} placeholder="Visitor name" />
              </div>
              <div className="space-y-1.5">
                <Label>Purpose</Label>
                <Input value={vPurpose} onChange={(e) => setVPurpose(e.target.value)} placeholder="Meet teacher / fee / delivery" />
              </div>
              <div className="space-y-1.5">
                <Label>Meeting with</Label>
                <Input value={vMeeting} onChange={(e) => setVMeeting(e.target.value)} placeholder="Ms. Nadia Khan" />
              </div>
              <div className="flex items-end">
                <Button onClick={addVisitor} className="gap-1.5">
                  <Plus className="h-4 w-4" /> Check in
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Today's visitor log</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {visitors.map((v) => (
                <div key={v.id} className="flex items-center gap-3 rounded-lg border p-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                    <DoorOpen className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{v.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {v.purpose} · {v.meeting}
                    </p>
                  </div>
                  <div className="text-right text-xs text-muted-foreground">
                    <p>In: {v.timeIn}</p>
                    {v.timeOut && <p>Out: {v.timeOut}</p>}
                  </div>
                  {v.timeOut ? (
                    <Badge variant="secondary">Left</Badge>
                  ) : (
                    <Button size="sm" variant="outline" onClick={() => markOut(v.id)}>
                      Check out
                    </Button>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------- Student lookup / counter ---------- */}
        <TabsContent value="counter" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Find a student</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="relative max-w-md">
                <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by name, roll no, or phone…"
                  className="pl-8"
                />
              </div>
              {matches.map((s) => (
                <div key={s.id} className="flex items-center gap-3 rounded-lg border p-3">
                  <Avatar className="h-9 w-9">
                    <AvatarFallback>{getInitials(s.name)}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{s.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {s.rollNo} · {s.group} · Guardian: {s.guardian}
                    </p>
                  </div>
                  <Badge variant={s.feeStatus === "paid" ? "success" : s.feeStatus === "partial" ? "warning" : "danger"}>
                    {s.feeStatus === "paid" ? "Fee clear" : s.feeStatus === "partial" ? "Partial" : "Fee due"}
                  </Badge>
                </div>
              ))}
              {query.length >= 2 && matches.length === 0 && (
                <p className="py-4 text-center text-sm text-muted-foreground">No student found.</p>
              )}
            </CardContent>
          </Card>

          <div className="grid gap-3 sm:grid-cols-2">
            <Link
              href="/school/fees"
              className="group flex items-center gap-3 rounded-xl border bg-card p-4 transition-all hover:border-primary/40 hover:shadow-sm"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-success/10 text-success">
                <Wallet className="h-5 w-5" />
              </span>
              <span className="flex-1">
                <p className="text-sm font-medium">Fee collection counter</p>
                <p className="text-xs text-muted-foreground">Collect fees & print receipts</p>
              </span>
              <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/apply/status"
              className="group flex items-center gap-3 rounded-xl border bg-card p-4 transition-all hover:border-primary/40 hover:shadow-sm"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-info/10 text-info">
                <ClipboardList className="h-5 w-5" />
              </span>
              <span className="flex-1">
                <p className="text-sm font-medium">Track an application</p>
                <p className="text-xs text-muted-foreground">Help parents check admission status</p>
              </span>
              <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
