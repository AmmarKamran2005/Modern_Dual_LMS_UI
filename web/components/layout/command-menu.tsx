"use client";

import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  UserPlus,
  Wallet,
  CalendarCheck,
  GraduationCap,
  BarChart3,
  Settings,
  MessageSquare,
  FileText,
  CalendarRange,
  IdCard,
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
} from "@/components/ui/command";

export function CommandMenu() {
  const router = useRouter();
  const { commandOpen, setCommandOpen, mode } = useApp();

  const go = (href: string) => {
    setCommandOpen(false);
    router.push(href);
  };

  const base = mode === "coaching" ? "/coaching" : "/school";

  return (
    <CommandDialog open={commandOpen} onOpenChange={setCommandOpen}>
      <CommandInput placeholder="Search or jump to…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Quick actions">
          <CommandItem onSelect={() => go("/admissions")}>
            <UserPlus /> Review admissions
          </CommandItem>
          <CommandItem onSelect={() => go(`${base}/fees`)}>
            <Wallet /> Collect fee
          </CommandItem>
          <CommandItem onSelect={() => go(`${base}/attendance`)}>
            <CalendarCheck /> Mark attendance
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Navigate">
          <CommandItem onSelect={() => go("/dashboard")}>
            <LayoutDashboard /> Dashboard
          </CommandItem>
          <CommandItem onSelect={() => go("/admissions")}>
            <UserPlus /> Admissions
          </CommandItem>
          <CommandItem onSelect={() => go(`${base}/students`)}>
            <Users /> Students
          </CommandItem>
          <CommandItem
            onSelect={() =>
              go(mode === "coaching" ? "/coaching/batches" : "/school/classes")
            }
          >
            <GraduationCap /> {mode === "coaching" ? "Batches" : "Classes & Sections"}
          </CommandItem>
          <CommandItem onSelect={() => go("/timetable")}>
            <CalendarRange /> Timetable
          </CommandItem>
          <CommandItem onSelect={() => go(`${base}/fees`)}>
            <Wallet /> Fees
          </CommandItem>
          <CommandItem
            onSelect={() =>
              go(mode === "coaching" ? "/coaching/tests" : "/school/exams")
            }
          >
            <FileText /> Exams & Results
          </CommandItem>
          <CommandItem onSelect={() => go("/cards")}>
            <IdCard /> Cards & Documents
          </CommandItem>
          <CommandItem onSelect={() => go("/communication")}>
            <MessageSquare /> Communication
          </CommandItem>
          <CommandItem onSelect={() => go("/reports")}>
            <BarChart3 /> Reports
          </CommandItem>
          <CommandItem onSelect={() => go("/settings")}>
            <Settings /> Settings
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
