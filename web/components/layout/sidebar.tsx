import { Logo } from "@/components/layout/logo";
import { ModeSwitcher } from "@/components/layout/mode-switcher";
import { SidebarNav } from "@/components/layout/sidebar-nav";

export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-sidebar-border bg-sidebar lg:flex">
      <div className="flex h-16 items-center border-b border-sidebar-border px-5">
        <Logo />
      </div>
      <div className="px-3 pt-4">
        <ModeSwitcher />
      </div>
      <div className="min-h-0 flex-1">
        <SidebarNav />
      </div>
    </aside>
  );
}
