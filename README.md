# EduSphere 360 — Unified Coaching + School Management System

> A production-grade, enterprise SaaS UI for running a **coaching academy** and a
> **school/college** from one platform. Built with Next.js 15, TypeScript, Tailwind,
> and shadcn/ui. Pakistan-first (PKR · Urdu/English · WhatsApp-native).

![Phase](https://img.shields.io/badge/Phase-1%E2%80%9311%20complete-4F46E5)
![Stack](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6)
![Build](https://img.shields.io/badge/build-passing-16a34a)

---

## ✨ What this is

EduSphere 360 is a **dual-engine** education ERP. One owner login runs two operating modes
that share finance, communication, HR, and AI underneath:

| Mode | Core unit | Locations | Examples |
|------|-----------|-----------|----------|
| **Coaching / Academy** | **Batch** (subject × teacher × shift × timing) | Branches | MDCAT Premium, ECAT Crash Course |
| **School / College** | **Class + Section** | Campuses | Grade 9-A, FSc Pre-Medical Y1 |

Flip between them with the **mode switcher**; the sidebar, vocabulary, and dashboards adapt.

---

## 📂 Repository structure

```
EduSphere-360/
├── docs/        ← THE PLAN: 16-document product & UX architecture blueprint
│   ├── 00-README.md ............ Product vision + index
│   ├── 01-system-architecture.md
│   ├── 02-roles-rbac.md
│   ├── 03-information-architecture.md
│   ├── 04-marketing-website.md
│   ├── 05-auth-onboarding.md
│   ├── 06-owner-dashboard.md
│   ├── 07-coaching-modules.md
│   ├── 08-school-modules.md
│   ├── 09-academic-exam-finance.md
│   ├── 10-communication-ai.md
│   ├── 11-reporting-analytics.md
│   ├── 12-database-blueprint.md ... ERD-level entities & relationships
│   ├── 13-api-blueprint.md ........ Endpoint + auth + permission strategy
│   ├── 14-design-system.md
│   └── 15-roadmap-ux.md
│
└── web/         ← THE APP: Next.js 15 implementation
    ├── app/                 App Router routes (marketing, auth, app, portal)
    ├── components/          UI primitives + feature modules
    ├── lib/                 Mock data, types, utils
    └── hooks/
```

---

## 🚀 Run it locally

```bash
cd web
npm install
npm run dev
# open http://localhost:3000
```

It's a UI prototype with **mock data and simulated auth — any password works.**

**Suggested tour:** Landing page → **Log in** (any password) → **System Selection**
(Coaching / School) → onboarding wizard → **Dashboard**. Use the **mode switcher**
(top-left) and **⌘K** command palette. Try Students → profile, Batches → roster,
Fees → *Collect*, the **AI Hub**, and the **Parent Portal** (user menu).

---

## 🧩 Implemented (Phases 1–11)

| Phase | Module |
|------:|--------|
| 0 | **Landing page** — premium marketing site → login/register |
| 1 | **Foundation** — design system, app shell, sidebar, topbar, mode switcher, ⌘K command menu, theme system, **Owner Super Dashboard** (KPIs, revenue/growth charts, branch health score, fee gauge, defaulters, AI insights, activity, quick actions) |
| 2 | **Auth & Onboarding** — login, register, forgot password, OTP, system selection, mode-aware onboarding wizard |
| 3 | **Students** — list (search/sort/filter/select/bulk/paginate), profile (attendance/fees/results tabs), add-admission dialog |
| 4 | **Teachers** — directory + profile (performance/schedule/payroll + AI insights) |
| 5 | **Batches** (coaching card grid + roster) / **Classes & Sections** (school accordion) |
| 6 | **Attendance** — roll-call grid (present/absent/late/leave) + WhatsApp alerts |
| 7 | **Fees & Accounting** — invoices, defaulters, counter **Collect-fee** dialog |
| 8 | **Exams & Results** — exam cards, merit list, create-exam (AI generate) |
| 9 | **Parent Portal** — child switcher, attendance/results/homework/fees |
| 10 | **Settings** — org, locations, sessions, roles, billing, integrations |
| 11 | **Admissions CRM** (Kanban), **Communication Hub**, **AI Hub**, **Reports**, **Transport**, **Library** |

**36 routes · production build green · `tsc` clean.**

---

## 🛠 Tech stack

- **Framework:** Next.js 15 (App Router) · React 19 · TypeScript (strict)
- **Styling:** Tailwind CSS · shadcn/ui (Radix) · CSS-variable design tokens (light/dark)
- **Charts:** Recharts · **Forms:** React Hook Form + Zod · **Icons:** Lucide
- **State:** React context (mode/command) + TanStack-ready patterns
- **Planned backend (see `docs/`):** ASP.NET Core / Node · PostgreSQL · Redis · WhatsApp Business API · JazzCash/Easypaisa · Claude AI layer

---

## 📐 Design

Enterprise SaaS aesthetic inspired by Stripe, Linear, Notion, HubSpot, and ClickUp —
clean, minimal, premium, fully responsive, light + dark mode, with Pakistan localization
(PKR currency, WhatsApp-first comms, fee challan workflows).

---

## 📋 The plan

Everything was designed before it was built. The complete **product & UX architecture
blueprint** lives in [`docs/`](./docs/00-README.md) — 16 documents covering vision,
multi-tenant architecture, RBAC, every module, the database (ERD-level), API surface,
the design system, and a phase-wise roadmap. Start at
[`docs/00-README.md`](./docs/00-README.md).

---

*Built as a Phase-1 UI/UX deliverable. Backend teams can implement directly against the
database and API blueprints in `docs/`.*
