"use client";

import { Check, ChevronsUpDown, GraduationCap, School } from "lucide-react";

import { useApp } from "@/components/providers/app-provider";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import type { Mode } from "@/lib/types";

const modes: {
  value: Mode;
  label: string;
  description: string;
  icon: typeof GraduationCap;
}[] = [
  {
    value: "coaching",
    label: "Coaching / Academy",
    description: "Batches, CRM, mock tests",
    icon: GraduationCap,
  },
  {
    value: "school",
    label: "School / College",
    description: "Classes, sections, result cards",
    icon: School,
  },
];

export function ModeSwitcher() {
  const { mode, setMode } = useApp();
  const active = modes.find((m) => m.value === mode)!;
  const Icon = active.icon;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="h-10 w-full justify-between gap-2 bg-sidebar-accent/10 px-2.5 text-sidebar-foreground hover:bg-sidebar-accent/20 hover:text-white border-sidebar-border"
        >
          <span className="flex items-center gap-2 truncate">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-sidebar-accent text-sidebar-accent-foreground">
              <Icon className="h-4 w-4" />
            </span>
            <span className="truncate text-[13px] font-medium">
              {active.label}
            </span>
          </span>
          <ChevronsUpDown className="h-4 w-4 shrink-0 opacity-60" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="w-[var(--radix-dropdown-menu-trigger-width)] min-w-64"
      >
        <DropdownMenuLabel>Switch workspace</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {modes.map((m) => {
          const MIcon = m.icon;
          return (
            <DropdownMenuItem
              key={m.value}
              onClick={() => setMode(m.value)}
              className="gap-2.5 py-2"
            >
              <span
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-md",
                  m.value === mode
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                )}
              >
                <MIcon className="h-4 w-4" />
              </span>
              <span className="flex flex-col">
                <span className="text-sm font-medium">{m.label}</span>
                <span className="text-xs text-muted-foreground">
                  {m.description}
                </span>
              </span>
              {m.value === mode && (
                <Check className="ml-auto h-4 w-4 text-primary" />
              )}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
