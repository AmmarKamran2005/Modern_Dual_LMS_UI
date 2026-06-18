import Link from "next/link";

import { Logo } from "@/components/layout/logo";

const columns = [
  {
    title: "Product",
    links: ["Features", "Coaching ERP", "School ERP", "Pricing", "Integrations"],
  },
  {
    title: "Company",
    links: ["About Us", "Blog", "Careers", "Contact", "Partners"],
  },
  {
    title: "Resources",
    links: ["Help Center", "Demo Booking", "API Docs", "Status", "Changelog"],
  },
  {
    title: "Legal",
    links: ["Privacy Policy", "Terms of Service", "Data Security", "Refund Policy"],
  },
];

export function MarketingFooter() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div className="space-y-4">
            <Logo />
            <p className="max-w-xs text-sm text-muted-foreground">
              The operating system for education businesses — run your coaching
              academy and school from one premium platform.
            </p>
            <p className="text-xs text-muted-foreground">
              🇵🇰 Made for Pakistan · PKR · Urdu &amp; English · WhatsApp-native
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-3 text-sm font-semibold">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l}>
                    <span className="cursor-pointer text-sm text-muted-foreground transition-colors hover:text-foreground">
                      {l}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © 2026 EduSphere 360. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-medium text-primary hover:underline">
              Log in
            </Link>
            <span className="text-border">·</span>
            <Link href="/register" className="text-sm font-medium text-primary hover:underline">
              Start free trial
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
