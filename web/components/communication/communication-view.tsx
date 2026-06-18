"use client";

import * as React from "react";
import {
  MessageSquare,
  Send,
  Megaphone,
  FileText,
  Zap,
  Check,
  Users,
  Search,
} from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn, getInitials } from "@/lib/utils";

const conversations = [
  { name: "Ayesha Khan (Parent)", last: "Thank you for the fee receipt!", time: "2m", unread: true, channel: "WhatsApp" },
  { name: "Usman Tariq (Parent)", last: "Is there a class on Saturday?", time: "1h", unread: true, channel: "WhatsApp" },
  { name: "Hassan Raza (Student)", last: "Sir, shared the homework", time: "3h", unread: false, channel: "WhatsApp" },
  { name: "Fatima Noor (Parent)", last: "Okay, noted. Thanks.", time: "1d", unread: false, channel: "SMS" },
];

const templates = [
  { name: "Absent Alert", channel: "WhatsApp", lang: "EN/UR", category: "Attendance" },
  { name: "Fee Reminder", channel: "WhatsApp + SMS", lang: "EN/UR", category: "Finance" },
  { name: "Fee Receipt", channel: "WhatsApp", lang: "EN", category: "Finance" },
  { name: "Result Published", channel: "WhatsApp", lang: "EN/UR", category: "Exams" },
  { name: "Homework Reminder", channel: "WhatsApp", lang: "EN", category: "Academics" },
  { name: "Holiday Notice", channel: "Broadcast", lang: "EN/UR", category: "General" },
];

const automations = [
  { name: "Absent Alert", trigger: "Attendance marked absent", channel: "WhatsApp", active: true },
  { name: "Fee Reminder", trigger: "Invoice overdue by 3 days", channel: "WhatsApp + SMS", active: true },
  { name: "Fee Receipt", trigger: "Payment collected", channel: "WhatsApp", active: true },
  { name: "Result Announcement", trigger: "Result published", channel: "WhatsApp", active: true },
  { name: "Low Attendance Warning", trigger: "Attendance below 75%", channel: "WhatsApp", active: false },
  { name: "Birthday Wish", trigger: "Student birthday", channel: "WhatsApp", active: false },
];

export function CommunicationView() {
  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Communication Hub" description="WhatsApp, SMS & email — one inbox, broadcasts, templates, and automations.">
        <Button className="gap-2"><Megaphone className="h-4 w-4" /> New Broadcast</Button>
      </PageHeader>

      <Tabs defaultValue="inbox">
        <TabsList>
          <TabsTrigger value="inbox" className="gap-1.5"><MessageSquare className="h-3.5 w-3.5" /> Inbox</TabsTrigger>
          <TabsTrigger value="broadcast" className="gap-1.5"><Megaphone className="h-3.5 w-3.5" /> Broadcast</TabsTrigger>
          <TabsTrigger value="templates" className="gap-1.5"><FileText className="h-3.5 w-3.5" /> Templates</TabsTrigger>
          <TabsTrigger value="automations" className="gap-1.5"><Zap className="h-3.5 w-3.5" /> Automations</TabsTrigger>
        </TabsList>

        <TabsContent value="inbox">
          <Card>
            <CardContent className="p-0">
              <div className="border-b p-3">
                <div className="relative max-w-xs">
                  <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input placeholder="Search conversations…" className="pl-8" />
                </div>
              </div>
              <div className="divide-y">
                {conversations.map((c) => (
                  <button key={c.name} className={cn("flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-muted/50", c.unread && "bg-primary/[0.03]")}>
                    <Avatar className="h-10 w-10"><AvatarFallback>{getInitials(c.name)}</AvatarFallback></Avatar>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="truncate text-sm font-medium">{c.name}</p>
                        <Badge variant="secondary" className="h-4 px-1.5 text-[9px]">{c.channel}</Badge>
                      </div>
                      <p className="truncate text-xs text-muted-foreground">{c.last}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-[11px] text-muted-foreground">{c.time}</span>
                      {c.unread && <span className="h-2 w-2 rounded-full bg-primary" />}
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="broadcast">
          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader><CardTitle className="text-base">Compose broadcast</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Audience</Label>
                  <div className="flex flex-wrap gap-2">
                    {["All students", "All parents", "Defaulters", "Grade 9 — A", "MDCAT Premium"].map((a) => (
                      <Badge key={a} variant={a === "Defaulters" ? "default" : "secondary"} className="cursor-pointer">{a}</Badge>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Channel</Label>
                  <div className="flex gap-2">
                    {["WhatsApp", "SMS", "Email", "In-app"].map((ch, i) => (
                      <button key={ch} className={cn("rounded-md border px-3 py-1.5 text-sm", i === 0 ? "border-primary bg-primary/5 text-primary" : "border-input text-muted-foreground")}>{ch}</button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="msg">Message</Label>
                  <textarea id="msg" rows={4} defaultValue="Dear {parent_name}, this is a reminder that {student_name}'s fee for June is due. Please pay by 10th. — Falcon Education" className="w-full rounded-md border border-input bg-background p-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                  <p className="text-xs text-muted-foreground">Tokens: {"{parent_name}"}, {"{student_name}"}, {"{fee_due}"}, {"{batch}"}</p>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline">Schedule</Button>
                  <Button className="gap-2"><Send className="h-4 w-4" /> Send now</Button>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle className="text-base">Estimate</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 rounded-lg border p-3">
                  <Users className="h-5 w-5 text-primary" />
                  <div><p className="text-lg font-semibold">1,284</p><p className="text-xs text-muted-foreground">recipients</p></div>
                </div>
                <div className="flex items-center gap-3 rounded-lg border p-3">
                  <MessageSquare className="h-5 w-5 text-success" />
                  <div><p className="text-lg font-semibold">1,284</p><p className="text-xs text-muted-foreground">WhatsApp credits</p></div>
                </div>
                <p className="text-xs text-muted-foreground">Estimated delivery: ~2 minutes</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="templates">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {templates.map((t) => (
              <Card key={t.name} className="p-4">
                <div className="flex items-start justify-between">
                  <FileText className="h-5 w-5 text-primary" />
                  <Badge variant="secondary">{t.category}</Badge>
                </div>
                <p className="mt-3 text-sm font-medium">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.channel} · {t.lang}</p>
                <Button variant="outline" size="sm" className="mt-3 w-full">Edit template</Button>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="automations">
          <Card>
            <CardContent className="space-y-2 p-4">
              {automations.map((a) => (
                <div key={a.name} className="flex items-center gap-3 rounded-lg border p-3">
                  <span className={cn("flex h-9 w-9 items-center justify-center rounded-lg", a.active ? "bg-success/10 text-success" : "bg-muted text-muted-foreground")}>
                    <Zap className="h-4 w-4" />
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{a.name}</p>
                    <p className="text-xs text-muted-foreground">When: {a.trigger} → {a.channel}</p>
                  </div>
                  <span className={cn("flex h-6 w-11 items-center rounded-full p-0.5 transition-colors", a.active ? "bg-success justify-end" : "bg-muted justify-start")}>
                    <span className="h-5 w-5 rounded-full bg-white shadow" />
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
