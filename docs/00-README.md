# EduSphere 360 — Product & UX Architecture Blueprint

> **Phase 1 Deliverable:** UI/UX + Product Architecture only.
> No backend code, no APIs, no SQL migrations. This is the blueprint a frontend
> team builds against and a backend team implements behind.

**Product:** EduSphere 360 — a Unified Education Management Ecosystem
**Two products, one platform:**
- **Coaching / Academy Management** — core unit = **Batch**
- **School / College Management** — core unit = **Class + Section**

**Target market:** Pakistan-first (multi-branch coaching academies + private schools/colleges),
expandable to South Asia / MENA. Urdu + English, PKR-first, WhatsApp-native.

---

## How to read this blueprint

The documents map to the required 10-section output structure:

| # | Document | Covers Spec Parts |
|---|----------|-------------------|
| 00 | [README / Product Vision](00-README.md) | Vision, Exec Summary |
| 01 | [System Architecture](01-system-architecture.md) | Part 3 (Multi-tenant), Part 17 (Tech Stack), §2 |
| 02 | [User Roles & RBAC](02-roles-rbac.md) | Part 4 |
| 03 | [Information Architecture](03-information-architecture.md) | §4 — Nav, Sitemap, Routing |
| 04 | [Marketing Website](04-marketing-website.md) | Part 1 |
| 05 | [Auth & Onboarding](05-auth-onboarding.md) | Part 2 |
| 06 | [Owner Super Dashboard](06-owner-dashboard.md) | Part 5 |
| 07 | [Coaching Modules](07-coaching-modules.md) | Part 6 |
| 08 | [School / College Modules](08-school-modules.md) | Part 7 |
| 09 | [Academic, Exams & Finance](09-academic-exam-finance.md) | Parts 8, 9, 10 |
| 10 | [Communication & AI Layer](10-communication-ai.md) | Parts 11, 12 |
| 11 | [Reporting & Analytics](11-reporting-analytics.md) | Part 13 |
| 12 | [Database Blueprint (ERD-level)](12-database-blueprint.md) | Part 14 |
| 13 | [API Blueprint](13-api-blueprint.md) | Part 15 |
| 14 | [Design System](14-design-system.md) | Part 16 |
| 15 | [Roadmap & UX Recommendations](15-roadmap-ux.md) | §9, §10 |

---

## 1. Product Vision

### 1.1 The one-line pitch
> **EduSphere 360 is the operating system for education businesses** — one login that runs
> a coaching academy and a school under the same roof, across every branch and campus,
> with AI that tells the owner where the money, the students, and the risk actually are.

### 1.2 The problem
Education entrepreneurs in Pakistan (and similar markets) typically run a **hybrid** business:
a coaching/academy wing (MDCAT/ECAT/O-A Level prep, evening batches) **and** a regular
school/college wing — often across **multiple physical locations**. Today they juggle:

- Separate registers for batches vs. classes
- Excel sheets for fee collection and defaulters
- WhatsApp groups for parent communication
- No consolidated view of revenue across branches
- Manual OMR/test marking and merit lists
- Zero predictive insight (who will drop out, which branch is bleeding)

Existing tools force a choice: **either** a coaching CRM **or** a school ERP — never both,
never unified, rarely localized for Pakistan (PKR, Urdu, WhatsApp, fee-voucher culture).

### 1.3 The solution
A **single multi-tenant SaaS** where the Owner switches between two operating modes:

```
                    ┌──────────────────────────────┐
                    │        EduSphere 360          │
                    │     (One Owner Account)       │
                    └───────────────┬──────────────┘
                          ┌─────────┴─────────┐
              ┌───────────▼──────────┐  ┌─────▼────────────────┐
              │  COACHING MODE       │  │  SCHOOL MODE          │
              │  Unit = BATCH        │  │  Unit = CLASS+SECTION │
              │  Branches            │  │  Campuses             │
              │  Admissions CRM      │  │  Academic Sessions    │
              │  Mock/Entry Tests    │  │  Result Cards         │
              └──────────────────────┘  └───────────────────────┘
                          └─────────┬─────────┘
                    ┌───────────────▼──────────────┐
                    │   SHARED CORE SERVICES        │
                    │ Finance · Comms · AI · RBAC   │
                    │ Reporting · Files · Audit     │
                    └──────────────────────────────┘
```

### 1.4 Design principles
1. **Mode-aware, not mode-locked.** The same person can own both; the UI adapts vocabulary
   (Batch vs. Class), workflows, and dashboards to the active mode — but shares finance,
   comms, HR, and AI underneath.
2. **Owner-first.** The hero experience is the Owner Super Dashboard: revenue, branch health,
   defaulters, and AI insight in 5 seconds.
3. **Front-desk speed.** The highest-frequency users (Front Desk, Accountant) get
   keyboard-first, low-friction screens — admission and fee collection in < 60 seconds.
4. **WhatsApp-native.** In this market WhatsApp *is* the notification channel. It is a
   first-class citizen, not an afterthought.
5. **Localized by default.** PKR currency, Urdu/English bilingual UI, Pakistani phone formats,
   fee-voucher/challan workflows, local exam patterns (MDCAT/ECAT/Matric/FSc).
6. **AI as a co-pilot, not a gimmick.** Risk prediction, revenue forecasting, paper generation,
   and report-card comments are embedded *inside* the workflows that need them.
7. **Enterprise polish.** Stripe/Linear/Notion-grade visual quality — clean, minimal, premium —
   so it can be sold at a premium price and compete globally.

### 1.5 Who it's for (personas)
| Persona | Goal | Pain we kill |
|---------|------|--------------|
| **Owner / Director** (multi-branch) | See the whole business at a glance, decide | No consolidated view, gut-feel decisions |
| **Branch / Campus Admin** | Run one location smoothly | Manual coordination, no accountability |
| **Front Desk Officer** | Convert leads, admit students fast | Slow paperwork, lost inquiries |
| **Accountant** | Collect fees, chase defaulters, close books | Excel chaos, no audit trail |
| **Teacher** | Mark attendance, set tests, grade, communicate | Paper registers, manual marking |
| **Student** | Know schedule, results, fees, homework | No single source of truth |
| **Parent** | Track child's attendance, results, fees | Blind between report cards |

### 1.6 Why we win
- **Only true dual-engine** (Coaching + School) on one tenant.
- **Pakistan-localized** end to end (WhatsApp, PKR, Urdu, fee challans, OMR, entry-test culture).
- **AI insight layer** competitors don't have at this price point.
- **Front-desk & owner UX** tuned for the actual daily reality, not a generic CRM.

### 1.7 Success metrics (North Star)
- **Owner:** Daily Active Owner rate, "time-to-insight" < 5s on dashboard load.
- **Operations:** Avg. admission time, avg. fee-collection time, % fees auto-reminded.
- **Academic:** % attendance marked digitally, test-to-result turnaround time.
- **Growth:** Branch/campus count per tenant, student retention %, AI-flagged at-risk students recovered.

---

## 2. Executive Summary of the Architecture

- **Frontend:** Next.js 14+ (App Router), TypeScript, Tailwind + shadcn/ui, TanStack Query,
  Recharts/Tremor for analytics, next-intl for EN/UR bilingual + RTL.
- **Backend:** ASP.NET Core Web API (primary recommendation) **or** Node/Express — modular
  monolith, mode-aware services, PostgreSQL.
- **Database:** PostgreSQL (multi-tenant, row-level isolation by `organization_id`).
- **Core cross-cutting services:** RBAC, Finance, Communication Hub, AI layer, Reporting,
  File/Storage, Audit Log, Notifications.
- **Multi-tenancy:** Organization → (Branches | Campuses) → Sessions → Batches | Classes.
- **Integrations:** WhatsApp Business API, SMS gateway, Email, JazzCash/Easypaisa/Stripe,
  object storage, OMR scanning.

See [01-system-architecture.md](01-system-architecture.md) for the full picture.

---

*Continue to → [01 System Architecture](01-system-architecture.md)*
