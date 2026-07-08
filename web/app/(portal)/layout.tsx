import Link from "next/link";
import { Globe } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { INSTITUTE } from "@/lib/institute";

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
      <TooltipProvider delayDuration={200}>
        <div className="min-h-screen bg-muted/30">
          <header className="sticky top-0 z-20 border-b bg-background/85 backdrop-blur-xl">
            <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
              <div className="flex items-center gap-2.5">
                <Logo showText={false} />
                <div className="leading-tight">
                  <p className="text-[15px] font-semibold">{INSTITUTE.name}</p>
                  <p className="text-[10px] text-muted-foreground">
                    Online Portal · Session {INSTITUTE.session}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <Button variant="ghost" size="sm" asChild className="gap-1.5">
                  <Link href="/">
                    <Globe className="h-4 w-4" /> Website
                  </Link>
                </Button>
              </div>
            </div>
          </header>
          <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:py-8">
            {children}
          </main>
        </div>
      </TooltipProvider>
    </ThemeProvider>
  );
}
