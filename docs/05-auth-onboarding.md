# 05 · Authentication & Onboarding

Covers **Spec Part 2** and the multi-tenant **setup wizards** (Part 3 screens).

---

## 5.1 Auth screens

All auth pages share a **split layout**: left = brand panel (gradient, testimonial, trust logos);
right = form card. Bilingual toggle top-right. Mobile-first.

### Login  `/login`
- **Fields:** Email or phone · Password · "Remember me" · "Forgot password?".
- **Buttons:** `Login`; divider; **Social login** (Google primary; Apple optional); "Continue
  with phone (OTP)".
- **States:** invalid creds, locked account, unverified email banner, 2FA challenge redirect.
- **After login:** → System Selection (if multi-mode) → role dashboard.

### Register  `/register`
- **Context:** Self-serve trial creates a new **Organization** + Owner user.
- **Fields:** Full name · Organization name · Email · Phone · Password (strength meter) ·
  Country/Currency (PKR default) · "I run: Coaching / School / Both" · agree to terms.
- **Buttons:** `Create account`; Google sign-up.
- **After register:** → Email/Phone verification → Onboarding wizard.

### Forgot Password  `/forgot-password`
- Enter email/phone → send reset link/OTP → reset form (new password + confirm) → success → login.

### OTP Verification  `/verify-otp`
- 6-digit input (auto-advance, paste support) · resend timer (e.g. 60s) · channel (SMS/WhatsApp/
  email) · "change number". Used for phone verification, 2FA, and passwordless phone login.

### Email Verification  `/verify-email`
- "Check your inbox" screen + resend + "open mail app"; deep-link confirmation page on click.

### Two-Factor Authentication (2FA)
- **Setup (in Settings → Security):** choose TOTP (authenticator app, show QR + secret) or SMS/
  WhatsApp OTP; show **backup codes** (download/print).
- **Challenge (at login):** enter 6-digit code · "trust this device 30 days" · "use backup code".

### Social Login
- Google (primary), Apple (optional). On first social login for a *new* org → still run org
  onboarding. For staff invited to an existing org → join directly.

### Staff invitation flow
- Owner/Admin invites staff by email/phone with a role + location scope → invite link → set
  password / social → lands in their scoped dashboard (no org onboarding).

### Security defaults
- Rate-limit + lockout after N failed attempts; device/session list with revoke; password policy;
  audit every auth event; session expiry + refresh; optional IP allowlist (Enterprise).

---

## 5.2 System Selection (post-login)

If the org has **both** modes (or the user is scoped to both), show a **mode chooser**:

```
┌───────────────────────── Welcome back, {name} ─────────────────────────┐
│  Which system do you want to work in today?                            │
│                                                                        │
│   ┌────────────────────────┐      ┌────────────────────────┐           │
│   │  🎓 COACHING           │      │  🏫 SCHOOL / COLLEGE   │           │
│   │  Manage batches,       │      │  Manage classes,       │           │
│   │  admissions CRM, mock  │      │  sections, timetable,  │           │
│   │  tests, branches       │      │  result cards, campuses│           │
│   │            [Enter →]   │      │            [Enter →]   │           │
│   └────────────────────────┘      └────────────────────────┘           │
│   ☐ Remember my choice         You can switch anytime from the topbar. │
└────────────────────────────────────────────────────────────────────────┘
```
- Single-mode orgs skip this. Choice is remembered; Mode Switcher in topbar changes it later.

---

## 5.3 Onboarding wizards

Triggered after first owner login. **Two separate wizards** (one per mode); if "Both", run a
shared org step, then offer both. Progress saved per step; skippable steps allowed; "finish later".

### Shared Step 0 — Organization Setup
1. **Brand & basics:** org name, logo upload, primary color, country, timezone, currency (PKR),
   languages (EN/UR).
2. **Modes:** confirm Coaching / School / Both.
3. **Fiscal & sessions:** fiscal year start, default academic session name & dates.
4. **Owner profile & security:** confirm phone, optional 2FA prompt.

### Wizard A — Coaching onboarding
1. **Create first Branch** — name, address, contact, shifts (Morning/Evening/Weekend), working days.
2. **Subjects** — add subjects (Physics, Chemistry, Bio, Maths, English…) with codes.
3. **Teachers** — add/invite teachers; assign subjects.
4. **Create first Batch** — name, subject, teacher, branch, shift, days, timing, capacity, start date.
   Example presets: "Physics Evening Batch", "MDCAT Premium", "ECAT Crash Course".
5. **Fee structure** — fee per batch/plan, installments, due dates, late-fee policy.
6. **Admissions source/CRM** — lead sources (Walk-in, Facebook, Referral, WhatsApp), pipeline stages.
7. **Communication** — connect WhatsApp/SMS sender, pick default automations (absent, fee reminder).
8. **Invite staff** — Front Desk, Accountant.
9. **Finish** → Coaching dashboard with a guided checklist ("Add your first student").

### Wizard B — School onboarding
1. **Create first Campus** — name, address, principal, contact.
2. **Academic Session** — session name, terms (Term 1/2/3), start/end, holiday calendar.
3. **Classes & Sections** — add grades (Nursery…Grade 12 / FSc), sections per class (A/B/C),
   class capacity, class-incharge.
4. **Subjects & grading** — subjects per class, grading scheme (A1–G / GPA / %), pass marks.
5. **Teachers** — add/invite, assign subjects/classes.
6. **Timetable** — periods per day, period durations, breaks (full builder later in [09]).
7. **Fee structure** — fee heads (tuition, admission, exam, transport), classes' fee, installments.
8. **Optional modules** — enable Transport / Library / Hostel / Discipline.
9. **Communication** — WhatsApp/SMS, default automations.
10. **Invite staff** → School dashboard + guided checklist ("Admit your first student").

### Onboarding UX components
- Left **step rail** with progress %, right **form panel**, top "Save & exit", contextual help
  tips, sample-data option ("prefill with demo data to explore"), success confetti on finish,
  **setup checklist card** persisting on the dashboard until 100%.

---

## 5.4 Permissions setup (during/after onboarding)
- **Roles tab** in Settings: see default roles, clone to a **custom role** (role builder:
  module → resource → action checkboxes), assign location + mode scope.
- **Staff tab:** invite/import staff, assign role + scope, resend invite, deactivate.

---

*← [04 Marketing](04-marketing-website.md) · Continue to → [06 Owner Dashboard](06-owner-dashboard.md)*
