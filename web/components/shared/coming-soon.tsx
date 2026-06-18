"use client";

import { useRouter } from "next/navigation";
import { Construction, ArrowLeft, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function ComingSoon({
  title,
  phase,
  description,
}: {
  title: string;
  phase?: string;
  description?: string;
}) {
  const router = useRouter();
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center animate-fade-in">
      <div className="relative mb-6">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 to-violet-500/15">
          <Construction className="h-9 w-9 text-primary" />
        </div>
        <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-primary to-violet-500 text-white shadow-md">
          <Sparkles className="h-3.5 w-3.5" />
        </span>
      </div>
      {phase && (
        <Badge variant="default" className="mb-3">
          {phase}
        </Badge>
      )}
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        {description ??
          "This module is part of the EduSphere 360 build roadmap and will be implemented in an upcoming phase. The navigation, layout, and design system are fully wired and ready."}
      </p>
      <div className="mt-6 flex gap-3">
        <Button variant="outline" onClick={() => router.back()} className="gap-2">
          <ArrowLeft className="h-4 w-4" /> Go back
        </Button>
        <Button onClick={() => router.push("/dashboard")}>
          Back to Dashboard
        </Button>
      </div>
    </div>
  );
}
