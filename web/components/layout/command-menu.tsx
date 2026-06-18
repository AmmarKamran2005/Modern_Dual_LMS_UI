"use client";

import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  UserPlus,
  Wallet,
  CalendarCheck,
  GraduationCap,
  Sparkles,
  BarChart3,
  Settings,
  MessageSquare,
  CreditCard,
  FileText,
} from "lucide-react";

import { useApp } from "@/components/providers/app-provider";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";

export function CommandMenu() {
  const router = useRouter();
  const { commandOpen, setCommandOpen, mode, setMode } = useApp();

  const go = (href: string) => {
    setCommandOpen(false);
    router.push(href);
  };

  const base = mode === "coaching" ? "/coaching" : "/school";

  return (
    <CommandDialog open={commandOpen} onOpenChange={setCommandOpen}>
      <CommandInput placeholder="Search or jump to…  (students, fees, batches)" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Quick actions">
          <CommandItem onSelect={() => go(`${base}/students?new=1`)}>
            <UserPlus />
            New admission
            <CommandShortcut>A</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => go(`${base}/fees?collect=1`)}>
            <Wallet />
            Collect fee
            <CommandShortcut>F</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => go("/communication?compose=1")}>
            <MessageSquare />
            Send broadcast
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Navigate">
          <CommandItem onSelect={() => go("/dashboard")}>
            <LayoutDashboard /> Dashboard
          </CommandItem>
          <CommandItem onSelect={() => go(`${base}/students`)}>
            <Users /> Students
          </CommandItem>
          <CommandItem onSelect={() => go(`${base}/${mode === "coaching" ? "batches" : "classes"}`)}>
            <GraduationCap /> {mode === "coaching" ? "Batches" : "Classes"}
          </CommandItem>
          <CommandItem onSelect={() => go(`${base}/attendance`)}>
            <CalendarCheck /> Attendance
          </CommandItem>
          <CommandItem onSelect={() => go(`${base}/${mode === "coaching" ? "fees" : "fees"}`)}>
            <CreditCard /> Fees & Finance
          </CommandItem>
          <CommandItem onSelect={() => go(`${base}/${mode === "coaching" ? "tests" : "exams"}`)}>
            <FileText /> Exams & Results
          </CommandItem>
          <CommandItem onSelect={() => go("/ai")}>
            <Sparkles /> AI Insights
          </CommandItem>
          <CommandItem onSelect={() => go("/reports")}>
            <BarChart3 /> Reports
          </CommandItem>
          <CommandItem onSelect={() => go("/settings")}>
            <Settings /> Settings
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Workspace">
          <CommandItem
            onSelect={() => {
              setMode(mode === "coaching" ? "school" : "coaching");
              setCommandOpen(false);
            }}
          >
            <GraduationCap />
            Switch to {mode === "coaching" ? "School / College" : "Coaching / Academy"}
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
