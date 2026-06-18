"use client";

import * as React from "react";
import { MapPin, ChevronDown, Check } from "lucide-react";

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
import { branches } from "@/lib/mock-data";

export function LocationSwitcher() {
  const [selected, setSelected] = React.useState("all");
  const options = [
    { id: "all", name: "All Locations", city: "Network-wide" },
    ...branches.map((b) => ({ id: b.id, name: b.name, city: b.city })),
  ];
  const active = options.find((o) => o.id === selected)!;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="h-9 gap-2 px-3 text-sm font-medium"
        >
          <MapPin className="h-4 w-4 text-muted-foreground" />
          <span className="hidden max-w-[140px] truncate sm:inline">
            {active.name}
          </span>
          <ChevronDown className="h-3.5 w-3.5 opacity-60" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        <DropdownMenuLabel>Filter by location</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {options.map((o) => (
          <DropdownMenuItem
            key={o.id}
            onClick={() => setSelected(o.id)}
            className="justify-between"
          >
            <span className="flex flex-col">
              <span className="text-sm">{o.name}</span>
              <span className="text-xs text-muted-foreground">{o.city}</span>
            </span>
            {selected === o.id && (
              <Check className="h-4 w-4 text-primary" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
