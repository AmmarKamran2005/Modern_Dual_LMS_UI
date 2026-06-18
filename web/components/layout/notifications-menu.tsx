"use client";

import * as React from "react";
import { Bell, Check, AlertTriangle, Info, CircleCheck, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { notifications as seed } from "@/lib/mock-data";
import type { NotificationItem } from "@/lib/types";

const iconMap = {
  info: Info,
  success: CircleCheck,
  warning: Zap,
  danger: AlertTriangle,
};

const intentStyles: Record<NotificationItem["intent"], string> = {
  info: "bg-info/10 text-info",
  success: "bg-success/10 text-success",
  warning: "bg-warning/15 text-warning",
  danger: "bg-destructive/10 text-destructive",
};

export function NotificationsMenu() {
  const [items, setItems] = React.useState<NotificationItem[]>(seed);
  const unread = items.filter((n) => n.unread).length;

  const markAllRead = () =>
    setItems((prev) => prev.map((n) => ({ ...n, unread: false })));

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative text-muted-foreground"
          aria-label="Notifications"
        >
          <Bell className="h-[18px] w-[18px]" />
          {unread > 0 && (
            <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold text-destructive-foreground">
              {unread}
            </span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full p-0 sm:max-w-md">
        <SheetHeader className="flex-row items-center justify-between border-b">
          <div>
            <SheetTitle>Notifications</SheetTitle>
            <SheetDescription>
              {unread} unread of {items.length}
            </SheetDescription>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={markAllRead}
            className="gap-1.5 text-xs"
          >
            <Check className="h-3.5 w-3.5" /> Mark all read
          </Button>
        </SheetHeader>
        <ScrollArea className="h-[calc(100vh-5rem)]">
          <div className="divide-y">
            {items.map((n) => {
              const Icon = iconMap[n.intent];
              return (
                <button
                  key={n.id}
                  onClick={() =>
                    setItems((prev) =>
                      prev.map((x) =>
                        x.id === n.id ? { ...x, unread: false } : x
                      )
                    )
                  }
                  className={cn(
                    "flex w-full items-start gap-3 px-5 py-4 text-left transition-colors hover:bg-muted/50",
                    n.unread && "bg-primary/[0.03]"
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                      intentStyles[n.intent]
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="flex-1 space-y-0.5">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium leading-snug">
                        {n.title}
                      </p>
                      {n.unread && (
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {n.description}
                    </p>
                    <p className="text-[11px] text-muted-foreground/70">
                      {n.time}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
