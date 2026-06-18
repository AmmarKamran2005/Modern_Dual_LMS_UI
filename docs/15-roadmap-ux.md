# 15 · UX Recommendations & Development Roadmap

Covers output **§9 UX Recommendations** and **§10 Development Roadmap (Phase-wise)**.

---

## §9 — UX Recommendations

### Strategic UX bets
1. **Mode-aware, single product.** One nav, one login; vocabulary + dashboards adapt to Coaching
   vs School. Never make a dual-business owner log in twice.
2. **Owner-first hero.** The Super Dashboard is the product's "wow". Optimize its load + insight
   density; it's what sells renewals.
3. **Front-desk velocity.** Admission < 60s, fee collection < 60s — keyboard-first, search-driven,
   minimal clicks, print + WhatsApp in one action. These are the highest-frequency flows.
4. **WhatsApp everywhere.** Every notable event offers a one-tap WhatsApp action; automations
   default-on with sane templates.
5. **AI in-context, human-approved.** Surface AI where the work happens (risk on attendance,
   remarks on result cards, forecast on revenue) — always editable, never auto-published.
6. **Bilingual & low-bandwidth.** EN/UR + RTL; SSR + skeletons + offline-tolerant attendance/
   collect for weak networks and low-end devices.
7. **Trust in finance.** Immutable ledger, visible audit trail, approval thresholds — accountants
   and owners must trust the numbers.

### UX guardrails
- One primary action per screen; destructive actions confirmed + reversible where possible.
- Consistent list/detail/form patterns across all 40+ modules (learn once, use everywhere).
- Progressive disclosure: simple by default, power features behind "advanced".
- Empty states teach (sample data, import, guided checklist).
- Saved views/filters per user; remembered scope (location/mode).
- Performance budget: dashboard < 2s perceived; cached KPIs; lazy charts; async heavy jobs.
- Accessibility AA; mobile-first for portals & field actions.

### Onboarding & adoption
- Guided setup checklist persisting until complete; demo-data toggle; in-app tips; role-specific
  "first task" nudges; Help Center + WhatsApp support in-app.

---

## §10 — Development Roadmap (Phase-wise)

> Phase 1 (this document) = **UI/UX + Product Architecture**. Below is the build sequence after.

### Phase 0 — Foundations (Design → Dev handoff)
Design system in Figma + coded (shadcn/tokens) · app shell (topbar, sidebar, mode switcher, command
palette) · auth screens · i18n scaffolding (EN/UR, RTL) · component library · clickable prototype.

### Phase 1 — Platform Core (MVP backbone)
Multi-tenant org + locations + sessions · Auth (login/register/OTP/2FA/social/invite) · RBAC + role
builder · Org/Branch/Campus setup wizards · User & staff management · Audit log · File storage ·
Notifications shell. **Goal:** a tenant can be created and configured.

### Phase 2 — Coaching MVP  *(launch wedge — fastest revenue)*
Admissions CRM (leads→convert) · Student registration · Batch management · Subjects/Teachers ·
Attendance (+absent WhatsApp) · Fee plans/invoices/**counter collect**/defaulters · Basic
announcements · ID cards · Coaching dashboard. **Goal:** an academy runs daily ops end-to-end.

### Phase 3 — Communication Hub + WhatsApp
WhatsApp Business API integration · templates · broadcasts · unified inbox · core automations
(absent, fee reminder, receipt, result) · SMS/email fallback · delivery analytics.

### Phase 4 — Examination Engine
Question bank · MCQ/subjective/online exams · OMR · auto-grading · result processing · merit lists ·
anti-cheat (randomization, tab detection, full-screen) · exam analytics. (Serves both modes.)

### Phase 5 — School MVP
Campus/class/section/session · admissions · timetable engine + clash detection + substitutions ·
attendance · exams/result cards · fee challans · parent/student/teacher portals · school dashboard.

### Phase 6 — Finance Depth + HR/Payroll
Expenses · payroll (structures/runs/payslips) · P&L · discounts/scholarships engine · online
payments (JazzCash/Easypaisa/Stripe) + reconciliation · HR (staff, leave, recruitment).

### Phase 7 — Owner Super Dashboard + Reporting
Executive dashboard (all widgets) · Branch/Campus Health Score · report hub + scheduler · role
dashboards · pre-aggregation/caching pipeline.

### Phase 8 — AI Layer
Risk + dropout prediction · revenue forecasting · teacher insights · question/paper generation ·
report-card comments · study planner · parent assistant · CV screening · "Ask EduSphere" NL query.

### Phase 9 — Optional School Modules
Transport · Library · Hostel · Discipline · Events · Inventory · Certificates.

### Phase 10 — Scale & Polish
White-label/theming · mobile apps (owner + parent) · advanced proctoring · data residency options ·
performance hardening · marketplace/integrations · multi-country (currency/locale) expansion.

### Sequencing rationale
- **Coaching first** = fastest time-to-revenue (simpler unit, hungry buyers, lower data complexity).
- **Comms early** = WhatsApp is the daily "wow" that drives retention.
- **Exams + Finance depth** = differentiation and stickiness.
- **School** reuses ~70% of core (people, finance, comms, exams) → faster once core exists.
- **AI + Owner dashboard** = upsell/premium tier and the executive love that renews contracts.

### Cross-cutting (every phase)
Audit logging · RBAC enforcement · i18n · responsive/mobile · accessibility · automated tests ·
observability · security review · performance budget.

---

## Closing note
This blueprint defines **what to build and how it should feel** for every screen, module, role, and
data relationship across both education models. A backend team can implement directly against
[12 Database Blueprint](12-database-blueprint.md) and [13 API Blueprint](13-api-blueprint.md); a
frontend team builds against [03 IA](03-information-architecture.md), the module docs, and
[14 Design System](14-design-system.md). Start at [00 README](00-README.md).

---

*← [14 Design System](14-design-system.md) · Back to → [00 README](00-README.md)*
