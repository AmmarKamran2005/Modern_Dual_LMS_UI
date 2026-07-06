"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { OtpInput } from "@/components/auth/otp-input";

export default function VerifyOtpPage() {
  const router = useRouter();
  const [code, setCode] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [seconds, setSeconds] = React.useState(45);

  React.useEffect(() => {
    if (seconds <= 0) return;
    const t = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [seconds]);

  const verify = () => {
    setLoading(true);
    setTimeout(() => {
      const configured = window.localStorage.getItem("edusphere:setup");
      router.push(configured ? "/dashboard" : "/select-system");
    }, 900);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
          <ShieldCheck className="h-6 w-6 text-primary" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">
            Verify your number
          </h1>
          <p className="text-sm text-muted-foreground">
            We sent a 6-digit code to your WhatsApp on{" "}
            <span className="font-medium text-foreground">+92 300 •••4567</span>.
          </p>
        </div>
      </div>

      <OtpInput value={code} onChange={setCode} />

      <Button
        className="w-full"
        disabled={code.length < 6 || loading}
        onClick={verify}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        {loading ? "Verifying…" : "Verify & continue"}
      </Button>

      <div className="text-center text-sm text-muted-foreground">
        {seconds > 0 ? (
          <>
            Resend code in{" "}
            <span className="font-medium text-foreground tabular-nums">
              0:{seconds.toString().padStart(2, "0")}
            </span>
          </>
        ) : (
          <button
            onClick={() => setSeconds(45)}
            className="font-medium text-primary hover:underline"
          >
            Resend code
          </button>
        )}
      </div>

      <Link
        href="/login"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
      >
        <ArrowLeft className="h-4 w-4" /> Back to login
      </Link>
    </div>
  );
}
