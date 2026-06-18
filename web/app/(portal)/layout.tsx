import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
      <TooltipProvider delayDuration={200}>
        <div className="min-h-screen bg-muted/30">
          <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-xl sm:px-6">
            <Logo />
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button variant="outline" size="sm" asChild className="gap-1.5">
                <Link href="/dashboard">
                  <ArrowLeft className="h-4 w-4" /> Admin
                </Link>
              </Button>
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
