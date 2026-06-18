# 01 · System Architecture

Covers **Spec Part 3 (Multi-Tenant)**, **Part 17 (Tech Stack)**, and output **§2 System Architecture**.

---

## 2.1 Architectural style

**Modular Monolith → Service-extractable.** Start as one deployable backend with strict module
boundaries; extract heavy modules (AI, Comms, Reporting) into services later. This keeps a
small Pakistani team productive while preserving a path to scale.

```
┌──────────────────────────────────────────────────────────────────────┐
│                         CLIENTS                                        │
│  Web App (Next.js)   ·   Parent/Student PWA   ·   Owner Mobile (later) │
└───────────────────────────────┬──────────────────────────────────────┘
                                 │  HTTPS / REST (+ WebSocket for live)
┌───────────────────────────────▼──────────────────────────────────────┐
│                       API GATEWAY / EDGE                               │
│   Auth middleware · Tenant resolver · Rate limit · Audit · i18n        │
└───────────────────────────────┬──────────────────────────────────────┘
                                 │
┌───────────────────────────────▼──────────────────────────────────────┐
│                    APPLICATION (Modular Monolith)                      │
│                                                                        │
│  MODE MODULES                          SHARED CORE                     │
│  ┌────────────────┐ ┌────────────────┐ ┌──────────────────────────┐   │
│  │ Coaching       │ │ School         │ │ Identity & RBAC          │   │
│  │  - Admissions  │ │  - Class/Sec   │ │ Finance & Accounting     │   │
│  │  - Batches     │ │  - Timetable   │ │ Communication Hub        │   │
│  │  - Mock Tests  │ │  - Result Cards│ │ Examination Engine       │   │
│  └────────────────┘ └────────────────┘ │ AI / Insights            │   │
│                                         │ Reporting & Analytics    │   │
│  PLATFORM                               │ HR & Payroll             │   │
│  ┌────────────────────────────────────┐│ Files & Documents        │   │
│  │ Tenant/Org · Audit · Notifications ││ Attendance (shared)      │   │
│  └────────────────────────────────────┘└──────────────────────────┘   │
└───────────────────────────────┬──────────────────────────────────────┘
                                 │
┌──────────────┬────────────────┼─────────────┬───────────────┬────────┐
│ PostgreSQL   │  Redis (cache  │ Object Store │ Search        │ Queue  │
│ (primary)    │  + sessions)   │ (S3-compat)  │ (Postgres FTS │ (jobs, │
│              │                │              │  → Meili)     │ async) │
└──────────────┴────────────────┴─────────────┴───────────────┴────────┘
                                 │
┌────────────────────────────────▼─────────────────────────────────────┐
│  EXTERNAL INTEGRATIONS                                                 │
│  WhatsApp Business API · SMS Gateway · SMTP/Email · JazzCash/Easypaisa │
│  · Stripe · OMR Scan service · LLM provider (Claude) for AI layer      │
└───────────────────────────────────────────────────────────────────────┘
```

---

## 2.2 Multi-tenant model (Part 3)

### Ownership hierarchy
```
Organization (the tenant — one Owner account, one billing entity)
│
├── Mode: COACHING
│     └── Branch (physical location)
│           └── Academic Session (e.g. "2026 Spring")
│                 └── Batch (Subject × Teacher × Shift × Days × Timing)
│                       └── Enrollment (Student ↔ Batch)
│
└── Mode: SCHOOL
      └── Campus (physical location)
            └── Academic Session (e.g. "2025-2026")
                  └── Class (Grade)  →  Section
                        └── Enrollment (Student ↔ Class+Section)
```

- **Tenant isolation:** Single database, **`organization_id` on every row**, enforced by a
  query-level tenant filter (global filter in EF Core / middleware-injected `WHERE org_id = ?`).
  Optionally upgrade large tenants to schema-per-tenant later.
- **A Branch and a Campus are both "Locations"** under the hood with a `type` discriminator —
  this lets shared modules (Finance, HR, Comms) treat them uniformly while UI vocabulary differs.
- **Mode is a per-Organization capability flag.** An org can have Coaching only, School only,
  or Both. The active mode is held in a **Mode Switcher** in the top nav.

### Setup flows (screens defined in [05 Auth & Onboarding](05-auth-onboarding.md))
- **Organization Setup** — name, logo, branding, country/timezone, currency (PKR default),
  modes enabled, fiscal year start, languages (EN/UR).
- **Branch Setup (Coaching)** — name, address, contact, shifts, working days, fee currency,
  default discount policy.
- **Campus Setup (School)** — name, address, principal, grading scheme, session calendar.
- **Academic Session Setup** — start/end dates, terms (Term 1/2/3 or Semesters), holiday calendar.
- **Permissions Setup** — assign roles to staff, scope each staff member to one/many locations.

### Scoping model
Every user has **role(s)** + a **location scope** (all locations / specific branch(es) / specific
campus(es)) + a **mode scope**. The Owner has unrestricted scope across all modes and locations.

---

## 2.3 Tech Stack Recommendation (Part 17)

| Layer | Recommendation | Why (Pakistan / enterprise) |
|-------|----------------|------------------------------|
| **Frontend** | **Next.js 14+ (App Router) + TypeScript** | SSR for fast first paint on low-end devices & weak networks; SEO for marketing site; one framework for marketing + app. |
| UI kit | **Tailwind CSS + shadcn/ui (Radix)** | Accessible, themeable, fast to build enterprise UI; matches design system in [14](14-design-system.md). |
| Data layer | **TanStack Query** + **Zustand** (light global state) | Server-state caching, optimistic updates for fast front-desk UX. |
| Charts | **Recharts / Tremor** | Dashboard-grade analytics with minimal effort. |
| i18n | **next-intl** + RTL support | Urdu/English bilingual, RTL for Urdu. |
| Forms | **React Hook Form + Zod** | Fast, validated forms (admissions, fee). |
| **Backend** | **ASP.NET Core Web API** (primary) *or* **Node.js + Express/NestJS** | ASP.NET: strong typing, EF Core, great for finance/transactions, common in PK enterprise. Node: faster hiring pool, JS end-to-end. Pick one; blueprint is stack-agnostic. |
| **Database** | **PostgreSQL 15+** | Relational integrity for finance/academics, JSONB for flexible config, strong FTS, row-level security. |
| ORM | EF Core (.NET) / Prisma (Node) | Migrations, tenant global filters. |
| **Caching** | **Redis** | Sessions, dashboard KPI cache, rate limiting, queues. |
| **Queue / Jobs** | **Redis + BullMQ** (Node) / **Hangfire** (.NET) | Async: WhatsApp blasts, report generation, AI jobs, fee reminders. |
| **Storage** | **S3-compatible** (AWS S3 / Cloudflare R2 / MinIO) | ID cards, certificates, OMR sheets, documents. |
| **Search** | Postgres FTS → **Meilisearch** at scale | Global search across students/leads/invoices. |
| **Notifications** | **WhatsApp Business API** (primary), SMS gateway (Telenor/Jazz/Twilio), SMTP (SendGrid/SES) | WhatsApp is the dominant channel locally. |
| **Payments** | **JazzCash + Easypaisa** (local), **Stripe** (cards/intl), bank/voucher (manual + reconciliation) | Local wallets are essential in PK. |
| **Analytics (product)** | PostHog (self-host option) | Usage analytics, funnels. |
| **AI layer** | **Claude (Anthropic) API** | Risk/forecast/paper-gen/report-comments; see [10](10-communication-ai.md). |
| **Realtime** | WebSocket / SignalR | Live attendance, exam monitoring, notifications. |
| **Infra** | Docker + a PK-friendly cloud (AWS me-south/ap-south, or local DC for data residency) | Latency + data-residency comfort for local clients. |
| **Observability** | OpenTelemetry + Grafana/Sentry | Errors, audit, performance. |

### Cross-cutting concerns
- **Auth:** JWT access + refresh, httpOnly cookies; optional 2FA (TOTP/SMS); session table in Redis.
- **Audit log:** every mutating action (who/what/when/where/before-after) — critical for finance trust.
- **Idempotency:** fee payments and WhatsApp sends use idempotency keys.
- **Offline-tolerance:** front-desk & attendance screens cache locally and sync (weak networks).
- **Feature flags:** per-org module enablement (Transport, Hostel, Library optional).

---

*← [00 README](00-README.md) · Continue to → [02 Roles & RBAC](02-roles-rbac.md)*
