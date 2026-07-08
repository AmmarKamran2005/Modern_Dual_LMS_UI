"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  GraduationCap,
  Users,
  BookOpen,
  Headset,
  Loader2,
  Info,
  ShieldCheck,
  KeyRound,
  Check,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { PasswordInput, PasswordStrength } from "@/components/auth/password-input";
import { cn } from "@/lib/utils";

type PortalRole = "student" | "parent" | "teacher" | "frontdesk";

const roles: {
  id: PortalRole;
  label: string;
  icon: typeof Users;
  idLabel: string;
  idPlaceholder: string;
  href: string;
  demo: { id: string; password: string };
}[] = [
  {
    id: "student",
    label: "Student",
    icon: GraduationCap,
    idLabel: "Roll Number",
    idPlaceholder: "FCM-26-101",
    href: "/portal/student",
    demo: { id: "FCM-26-101", password: "student123" },
  },
  {
    id: "parent",
    label: "Parent",
    icon: Users,
    idLabel: "Registered Mobile",
    idPlaceholder: "+92 300 1112233",
    href: "/portal/parent",
    demo: { id: "+92 300 1112233", password: "parent123" },
  },
  {
    id: "teacher",
    label: "Teacher",
    icon: BookOpen,
    idLabel: "Employee ID",
    idPlaceholder: "T-201",
    href: "/portal/teacher",
    demo: { id: "T-201", password: "teach123" },
  },
  {
    id: "frontdesk",
    label: "Front Desk",
    icon: Headset,
    idLabel: "Staff ID",
    idPlaceholder: "FD-01",
    href: "/portal/frontdesk",
    demo: { id: "FD-01", password: "desk123" },
  },
];

export default function PortalLoginPage() {
  const router = useRouter();
  const [role, setRole] = React.useState<PortalRole>("student");
  const [userId, setUserId] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  // First-login flow: temp password forces a password change
  const [firstLogin, setFirstLogin] = React.useState(false);
  const [newPass, setNewPass] = React.useState("");
  const [confirmPass, setConfirmPass] = React.useState("");

  const active = roles.find((r) => r.id === role)!;

  const login = (asFirstLogin = false) => {
    if (!userId || !password) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (asFirstLogin || password.startsWith("temp")) {
        setFirstLogin(true);
      } else {
        router.push(active.href);
      }
    }, 800);
  };

  const fillDemo = (asFirstLogin = false) => {
    setUserId(active.demo.id);
    setPassword(asFirstLogin ? "temp-8271" : active.demo.password);
  };

  const setNewPassword = () => {
    if (newPass.length < 8 || newPass !== confirmPass) return;
    setLoading(true);
    setTimeout(() => router.push(active.href), 800);
  };

  /* ---------- first-login: set new password ---------- */
  if (firstLogin) {
    return (
      <div className="mx-auto max-w-md space-y-6 animate-fade-in">
        <div className="space-y-3 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-warning/15">
            <KeyRound className="h-7 w-7 text-warning" />
          </div>
          <h1 className="text-2xl font-semibold">Set your new password</h1>
          <p className="text-sm text-muted-foreground">
            You logged in with a temporary password. For security, choose your
            own password before continuing.
          </p>
        </div>
        <Card>
          <CardContent className="space-y-4 p-6">
            <div className="space-y-2">
              <Label>New password</Label>
              <PasswordInput
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
                placeholder="At least 8 characters"
              />
              <PasswordStrength value={newPass} />
            </div>
            <div className="space-y-2">
              <Label>Confirm password</Label>
              <PasswordInput
                value={confirmPass}
                onChange={(e) => setConfirmPass(e.target.value)}
                placeholder="Re-enter password"
              />
              {confirmPass && newPass !== confirmPass && (
                <p className="text-xs text-destructive">Passwords do not match</p>
              )}
            </div>
            <Button
              className="w-full gap-2"
              disabled={loading || newPass.length < 8 || newPass !== confirmPass}
              onClick={setNewPassword}
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
              {loading ? "Saving…" : "Save & continue"}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  /* ---------- login ---------- */
  return (
    <div className="mx-auto max-w-md space-y-6 animate-fade-in">
      <div className="space-y-2 text-center">
        <h1 className="text-2xl font-semibold">Portal Login</h1>
        <p className="text-sm text-muted-foreground">
          Sign in to your {active.label.toLowerCase()} portal.
        </p>
      </div>

      {/* role picker */}
      <div className="grid grid-cols-4 gap-2">
        {roles.map((r) => {
          const Icon = r.icon;
          const isActive = role === r.id;
          return (
            <button
              key={r.id}
              onClick={() => {
                setRole(r.id);
                setUserId("");
                setPassword("");
              }}
              className={cn(
                "flex flex-col items-center gap-1.5 rounded-xl border p-3 text-xs font-medium transition-all",
                isActive
                  ? "border-primary bg-primary/5 text-primary shadow-sm"
                  : "border-input text-muted-foreground hover:border-primary/40"
              )}
            >
              <Icon className="h-5 w-5" />
              {r.label}
            </button>
          );
        })}
      </div>

      <Card>
        <CardContent className="space-y-4 p-6">
          <div className="space-y-2">
            <Label htmlFor="pid">{active.idLabel}</Label>
            <Input
              id="pid"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              placeholder={active.idPlaceholder}
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="ppass">Password</Label>
              <Link
                href="/forgot-password"
                className="text-xs font-medium text-primary hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <PasswordInput
              id="ppass"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          <Button
            className="w-full"
            disabled={loading || !userId || !password}
            onClick={() => login()}
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {loading ? "Signing in…" : `Sign in as ${active.label}`}
          </Button>

          {/* demo helpers */}
          <div className="flex flex-wrap items-center gap-1.5 border-t pt-3 text-xs text-muted-foreground">
            Demo:
            <button
              onClick={() => fillDemo(false)}
              className="rounded-full border bg-muted/40 px-2.5 py-1 font-medium transition-colors hover:border-primary/40 hover:text-foreground"
            >
              {active.label} login
            </button>
            {role === "student" && (
              <button
                onClick={() => fillDemo(true)}
                className="rounded-full border bg-muted/40 px-2.5 py-1 font-medium transition-colors hover:border-primary/40 hover:text-foreground"
              >
                First login (temp password)
              </button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* how access works — real-world provisioning */}
      <div className="space-y-2.5 rounded-xl border bg-card p-4 text-left">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <ShieldCheck className="h-4 w-4 text-primary" /> How do I get my account?
        </p>
        <ul className="space-y-1.5 text-xs text-muted-foreground">
          <li className="flex gap-2">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            Accounts are created by the institute — there is no self sign-up.
          </li>
          <li className="flex gap-2">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>
              <b>Students & parents:</b> on enrollment, your roll number and a
              temporary password are sent to the guardian's WhatsApp/SMS.
            </span>
          </li>
          <li className="flex gap-2">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>
              <b>Staff:</b> the admin office issues your employee ID and
              credentials on joining.
            </span>
          </li>
          <li className="flex gap-2">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            On first login you must set a new password. Lost access? Use
            "Forgot password" (OTP on registered mobile) or contact the office.
          </li>
        </ul>
      </div>
    </div>
  );
}
