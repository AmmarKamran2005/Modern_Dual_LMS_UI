# 03 · Information Architecture

Output **§4 Information Architecture** — global navigation, sitemap, routing, and shell layout.

---

## 4.1 The application shell

```
┌──────────────────────────────────────────────────────────────────────────┐
│ TOPBAR                                                                     │
│ [Logo] [Mode Switcher ▾]   [Global Search ⌘K]   [Location ▾] [🔔] [Help] [👤]│
├───────────┬────────────────────────────────────────────────────────────────┤
│ SIDEBAR   │  WORKSPACE                                                       │
│ (role &   │  ┌──────────────────────────────────────────────────────────┐  │
│  mode     │  │ Page header: Breadcrumb · Title · Primary actions         │  │
│  aware)   │  ├──────────────────────────────────────────────────────────┤  │
│           │  │ Filters / Tabs                                            │  │
│  ▸ Dash   │  │ Content (table / cards / form / detail)                   │  │
│  ▸ ...    │  │                                                           │  │
│           │  └──────────────────────────────────────────────────────────┘  │
│  [collapse]│  Right drawer (context details) slides in here ───────────────►│
└───────────┴────────────────────────────────────────────────────────────────┘
```

Key shell components:
- **Mode Switcher** — toggles Coaching ↔ School. Changes sidebar, vocabulary, dashboards.
  Hidden if org has only one mode.
- **Location selector** — "All Locations" or a specific Branch/Campus; scopes all data on screen.
- **Global Search (⌘K command palette)** — students, leads, invoices, batches/classes, staff,
  settings, quick actions ("Collect fee", "New admission").
- **Notification center** — system + comms events.
- **Account menu** — profile, language (EN/UR), theme (light/dark), logout.

---

## 4.2 Sitemap — Marketing (public)

```
/                         Home
/features                 Features
/solutions                Solutions hub
  /solutions/coaching     Coaching ERP
  /solutions/school       School/College ERP
/pricing                  Pricing
/about                    About Us
/contact                  Contact
/demo                     Demo Booking
/blog  ·  /blog/[slug]    Blog
/help  ·  /help/[article] Help Center
/login  /register  /forgot-password
```

## 4.3 Sitemap — Application (authenticated)

Top-level routes are **mode-prefixed** so the same modules can diverge:

```
/app
  /dashboard                     (role-aware landing)
  /switch-mode

  ── COACHING (/app/coaching/…) ──────────────────────────────
  /coaching/dashboard
  /coaching/crm                  Leads · Inquiries · Pipeline
  /coaching/students             Directory · Profile · Enrollments
  /coaching/batches              List · Detail · Roster · Schedule
  /coaching/subjects
  /coaching/teachers
  /coaching/attendance
  /coaching/homework
  /coaching/assignments
  /coaching/tests                Tests · Mock Exams · OMR · Question Bank
  /coaching/fees                 Invoices · Collect · Discounts · Scholarships
  /coaching/announcements
  /coaching/certificates         Certificates · ID Cards
  /coaching/complaints
  /coaching/reports

  ── SCHOOL (/app/school/…) ─────────────────────────────────
  /school/dashboard
  /school/admissions             Applications · Enrollment
  /school/students
  /school/classes                Classes · Sections · Promotion
  /school/subjects
  /school/timetable
  /school/attendance
  /school/exams                  Exams · Result Cards · Grading
  /school/homework  /school/assignments
  /school/fees
  /school/transport
  /school/library
  /school/hostel
  /school/discipline
  /school/events
  /school/reports

  ── SHARED (/app/…) ────────────────────────────────────────
  /finance                       (cross-mode rollups, expenses, P&L, payroll)
  /hr                            Staff · Leave · Recruitment
  /communication                 Inbox · Broadcasts · Templates · Automations
  /ai                            Insights · Forecasts · Generators
  /inventory
  /settings                      Org · Locations · Sessions · Roles · Billing · Integrations · Audit
  /profile

  ── PORTALS ────────────────────────────────────────────────
  /portal/teacher/…
  /portal/student/…
  /portal/parent/…
```

> **Why mode-prefixed routes?** Clean separation, mode-specific deep links, and the URL itself
> is the audit/scope signal. Shared modules live at the root and read the active location scope.

---

## 4.4 Navigation per role (sidebar contents)

| Role | Primary sidebar groups |
|------|------------------------|
| Owner | Dashboard · Coaching · School · Finance · HR · Communication · AI · Reports · Settings |
| Branch/Campus Admin | Dashboard · (mode modules, location-scoped) · Finance(local) · Comms · Reports |
| Front Desk | Dashboard · CRM/Admissions · Students · Fees(collect) · ID Cards · Complaints |
| Accountant | Finance · Fees · Payroll · Expenses · Reports |
| Teacher | My Day · My Batches/Classes · Attendance · Homework · Tests · Gradebook · Messages |
| Student | My Dashboard · Schedule · Homework · Tests · Results · Fees · Study Planner |
| Parent | Overview · Attendance · Results · Fees · Homework · Messages |

---

## 4.5 Cross-cutting UX patterns (used everywhere)

- **List pages:** Title + count + primary CTA · filter bar (search, status, date range, location)
  · saved views · bulk actions · density toggle · column chooser · export · pagination/infinite.
- **Detail pages:** Header (identity + status + quick actions) · tabbed body · right activity
  rail (timeline/audit) · related records.
- **Forms:** stepper for long flows, inline validation (Zod), autosave drafts, keyboard submit,
  "save & add another".
- **Create flows:** modal for short, full-page wizard for long (admission, onboarding).
- **Right drawer:** quick view/edit without leaving the list (student card, invoice).
- **Empty states:** illustration + 1-line + primary CTA + "import" secondary.
- **Bulk & keyboard:** front-desk/accountant screens fully keyboard-navigable.
- **Bilingual + RTL:** every label translatable; layout mirrors for Urdu.

---

*← [02 Roles & RBAC](02-roles-rbac.md) · Continue to → [04 Marketing Website](04-marketing-website.md)*
