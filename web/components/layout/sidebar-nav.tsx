"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { useApp } from "@/components/providers/app-provider";
import { getNav, footerNav } from "@/components/layout/nav-config";
import { cn } from "@/lib/utils";

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { mode } = useApp();
  const items = getNav(mode);

  const isActive = (href: string) =>
    href === "/dashboard"
      ? pathname === "/dashboard"
      : pathname.startsWith(href);

  const linkClass = (active: boolean) =>
    cn(
      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
      active
        ? "bg-primary/10 font-medium text-primary"
        : "text-muted-foreground hover:bg-muted hover:text-foreground"
    );

  return (
    <nav className="flex h-full flex-col px-3 py-4">
      <div className="flex-1 space-y-0.5 overflow-y-auto">
        {items.map((item) => {
          const active = isActive(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={linkClass(active)}
            >
              <Icon
                className={cn(
                  "h-[18px] w-[18px] shrink-0",
                  active ? "text-primary" : "text-muted-foreground/70"
                )}
              />
              <span className="truncate">{item.title}</span>
            </Link>
          );
        })}
      </div>

      <div className="space-y-0.5 border-t border-sidebar-border pt-3">
        {footerNav.map((item) => {
          const active = isActive(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={linkClass(active)}
            >
              <Icon className="h-[18px] w-[18px] text-muted-foreground/70" />
              {item.title}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
