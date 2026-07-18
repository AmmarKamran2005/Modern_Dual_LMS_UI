# Deliverable 3 — Master Build Plan
## EduSphere 360: Production-grade School + Coaching-Center Management Platform (Pakistan-first)

> Produced 18 July 2026. Every non-trivial decision cites the research base:
> **[C]** = `RESEARCH-CRITIQUE.md`, **[G§n]** = `RESEARCH-GAPS.md` section n,
> **[CB]** = `CODEBASE.md` (existing prototype), **[D-n]** = `DECISION-LOG.md` entry.
> Assumptions and open risks are flagged inline as **⚠ ASSUMPTION** / **⚠ RISK**.

---

# 1. Product definition & strategy

## 1.1 What we are building
A **multi-tenant SaaS platform** with one shared core and **two vertical modes** chosen per
tenant at onboarding:

- **School mode** — K-12/college SIS+ERP: admissions→SIS, attendance, timetable+substitution,
  IBCC-2026-ready gradebook & result cards, exams/date sheets, challan-centric fees with
  arrears/concessions, certificates, HR/payroll-lite, parent comms, regulator-ready reports.
- **Coaching mode** — academy OS: lead funnel (Meta/CTWA-native), rolling batches, test series
  (item bank, OMR ingestion, MDCAT/ECAT-pattern mocks, rank/percentile analytics), fee
  installments, teacher revenue-share, multi-branch/franchise.

**Why dual-vertical, single core**: the segments share ~60% of operational surface
(org/people/attendance/comms/payments) but diverge hard on calendar, assessment, scheduling,
money flows, and funnel **[G§2.3]** — a single "mode-switched" UX with two data specializations
serves both without pretending they're the same product. The existing UI prototype already
proves this UX **[CB]**.

**Why coaching is the launch wedge**: PK-native coaching-management software is a verified
white space (no proven incumbent; KIPS validates franchise-scale demand) while school ERP is
contested by 10+ live vendors **[G§1.2, G§1.1]**. Schools follow fast behind because our
school wedge is time-boxed: **legacy software breaks on the IBCC 2026 grading change** and fee
recovery + WhatsApp is the switching trigger **[G§2.5, G§1.4]**. **[D-3]**

## 1.2 Positioning & the three wedges
1. **"Recover your fees"** — challan + 1Bill + wallet rails + WhatsApp reminder automation with
   an owner-visible recovered-arrears counter. Sell cash flow, not features **[G§1.4, G§3]**.
2. **"2026-ready"** — IBCC dual-format result cards, MDCAT/ECAT-2026 validation engine (rules
   configurable per cycle, never hard-coded — the research showed even "facts" conflict
   **[G§2.4]**), NCP-aligned content tagging.
3. **"Software you can trust"** — security posture as sales narrative (PowerSchool/Byju's
   breaches; eSkooly support failures are the local trust gap **[G§1.1, G§6]**): published
   security page, DPA with every school, Urdu WhatsApp support with SLAs.

## 1.3 Pricing (v1 hypothesis — validate with design partners)
Flat PKR bands by enrollment (market's psychological model; sub-PKR 15k/mo ceiling for small
institutes **[G§1.4]**), with per-student pricing only above 1,000 students:
- **Free** — ≤50 students, core modules, community support (top-of-funnel; the market norm).
- **Starter PKR 3,500/mo** — ≤200 students; fees+comms+SIS/batches; WhatsApp at cost.
- **Growth PKR 9,000/mo** — ≤600 students; + exams/test-series, analytics, API.
- **Institution PKR 18,000/mo** — ≤1,500 students; + multi-branch, HR/payroll, priority support.
- **Network** — per-student (PKR 12–15/student/mo floor) + onboarding fee; franchise features.
- Add-on wallets: WhatsApp/SMS credits at cost + small margin (messaging is a per-message cost
  center — PKR ~3 utility / ~13 marketing **[G§4]** — never bundle "unlimited").
- **30-day trial, no card** (opt-out trials are unviable in PK; long trials convert ~2×
  **[C]§2-verified trial economics are directionally sound**), assisted onboarding included.
**⚠ ASSUMPTION**: exact band prices need design-partner validation; the *structure* (flat
bands + free tier + credit wallets) is evidence-based.

## 1.4 Tenancy & market decisions
- **Multi-tenant, shared schema, `tenant_id` on every row + PostgreSQL Row-Level Security**;
  per-tenant-DB escape hatch reserved for future enterprise/networks. Rationale: the only
  economics that work at PKR 3,500/mo; instant self-serve provisioning; the pattern every
  comparable many-small-tenant SaaS uses **[G§2.4]**. **[D-4]**
- **Pakistan-first**; India/Gulf expansion is explicitly out of scope until Phase 7 (compliance
  lift documented **[G§6]**). **⚠ ASSUMPTION** (business fork, flagged not asked): PK-first is
  inferred from the entire research corpus and the existing product's localization; if the
  owner intends India-first, the compliance and payments layers change materially.
- **Language**: English-primary UI, Urdu/Roman-Urdu everywhere users face parents (SMS/WhatsApp
  templates, notices, result cards, portal labels), full RTL support in the design system
  (already present **[CB]**). Full-Urdu UI is a fast-follow experiment, not v1 **[G§2.5]**.
- **Currency**: PKR only in v1.

---

# 2. Roles & experience map

Roles (from research + existing RBAC blueprint **[CB]**): **Owner/Director**, **Branch/Campus
Admin**, **Front Desk/Receptionist**, **Accountant**, **Teacher**, **Exam/Academic
Coordinator**, **Student**, **Parent/Guardian**, + coaching-specific **Counselor** (lead
funnel) and school-specific **Librarian/Transport** (Phase 5+). Platform-internal: **Support
operator** (impersonation with consent + audit).

Per-role daily-jobs the UX optimizes for (each maps to an existing prototype screen to be
hardened, or a new one):

| Role | The 3 things they do daily | Surface |
|---|---|---|
| Owner | cash position & defaulters; branch comparison; approvals | Owner dashboard (exists **[CB]**) |
| Admin | admissions pipeline; attendance exceptions; staff issues | Admin app |
| Front desk/Counselor | log inquiry → follow-up → convert; collect fee; print voucher | Front-desk portal (exists) + CRM kanban (exists) |
| Accountant | post payments; reconcile 1Bill webhooks vs bank; chase arrears | Fees module (exists, needs recon UI) |
| Teacher | mark attendance (≤60s/class); homework; marks entry | Teacher portal (exists) |
| Student | timetable; homework submit; mock results & rank; fee status | Student portal (exists) |
| Parent | absence/fee/result alerts on WhatsApp; pay; message school | WhatsApp-first + parent portal (exists) |

**Design principle carried from the prototype**: the highest-frequency flows (fee collection,
attendance, inquiry logging) must complete in under 60 seconds on a low-end Android over 3G —
this is now a *tested performance budget*, not a slogan (§8).

---

# 3. Architecture

## 3.1 Stack (decided, with rationale — **[D-5]**)

| Layer | Choice | Rationale (tied to research) |
|---|---|---|
| Front end | **Next.js 15 + React 19 + TypeScript (strict) + Tailwind + shadcn/ui** — keep the existing codebase | The prototype is a real asset: ~45 routes, design system, dual-mode UX already built and user-validated **[CB]**. Rebuilding it in another stack burns the only finished layer. |
| Parent/student mobile surface | **PWA first** (installable, offline-tolerant), Android wrapper (TWA) when needed | Android = 92% of mobile OS; 2G share ~52% → web-light beats native for reach; app-store billing is irrelevant for us (fees settle to school accounts, not in-app purchases) **[G§2.5, G§3]**. |
| Backend | **TypeScript: NestJS (Fastify adapter)** modular monolith | One language end-to-end with the existing front end → shared Zod schemas/types, one hiring pool (PK JS talent is abundant), fastest path with strong structure (DI, modules = future service seams). Trade-off vs alternatives: Django (research doc's implicit choice) duplicates types and splits the team across languages; ASP.NET (early blueprint option) has a thinner local hiring pool. Both would work; neither beats TS-everywhere on team leverage. **⚠ trade-off noted, not a religion.** |
| Database | **PostgreSQL 16** — RLS for tenancy, JSONB for per-board/config flexibility, `pgvector` later for RAG | Fits multi-tenant + finance integrity; every comparable product converges here **[G§2.4]**. One DB engine until proven insufficient. |
| Cache/queue | **Redis + BullMQ** | Webhook processing, WhatsApp/SMS dispatch, challan generation runs, reconciliation polling, AI batch jobs — the platform is queue-heavy by design (429-first AI, messaging rate caps) **[G§7]**. |
| Storage | S3-compatible object storage | Documents, photos, OMR scans, exports. |
| Observability | OpenTelemetry + Grafana/Loki + Sentry | Non-negotiable for finance webhooks and messaging delivery disputes. |
| Infra | **Docker on a managed cloud in a PK-latency-acceptable region (AWS me-south-1 Bahrain or equivalent), IaC from day 1; architected for lift to in-country hosting** | No binding localization law today, but PDPB drafts include localization **[G§6]** → we choose *migratability* (nothing region-locked: no proprietary serverless data stores) over premature PK colo (costly, weak managed services). **[D-6]** |
| CI/CD | GitHub Actions: typecheck, lint, unit/integration, Playwright E2E, migration checks, preview deploys | Phase-exit criteria are enforced by CI, not by promises (§8). |

## 3.2 Domain model (delta from the existing ERD blueprint **[CB docs/12]**)
The blueprint's core hierarchy stands (Org → Location → Session → Class/Section | Batch →
Enrollment; People: Student/Guardian/Staff↔User; Finance: Plan/Invoice/Payment). Research
forces these **changes and additions**:
1. **Ledger-grade money**: double-entry postings table under invoices/payments; immutable
   rows, reversing entries only; **idempotency key = clearing ref** (unique) for every gateway
   webhook — the one thing the research doc's fabricated code got right in pattern **[C§3-17]**.
2. **Challan/PSID entity**: invoice → challan(consumer_no, rail, status, expiry) → payments;
   supports 1Bill-via-aggregator + wallet + counter-cash against one invoice **[G§3]**.
3. **Concession engine as first-class data** (sibling %, staff-child, scholarship, ad-hoc
   waiver w/ approver) — school switching trigger #1 **[G§2.1]**.
4. **Assessment split**: `gradebook_*` (school: subject→term→result card with **dual
   marks/division + IBCC letter/GPA rendering**) vs `testseries_*` (coaching: item bank
   [subject/topic/difficulty/negative-marking], paper blueprint, attempt, OMR sheet, rank
   snapshot). Do **not** force one exam model — the research shows near-zero overlap **[G§2.3]**.
5. **Calendar split**: `academic_session/term` (school) vs `batch(start, end, shift, seats)`
   (coaching) both implementing a shared `enrollment_scope` interface.
6. **Lead/funnel entities** (coaching): lead(source incl. CTWA ref, stage, counselor,
   follow-ups) → admission → enrollment, with attribution kept for ad-ROI reporting **[G§2.2]**.
7. **Revenue-share**: teacher_contract(per-batch % of collections | per-lecture rate) →
   computed payout lines from *collected* (not billed) fees. **⚠ ASSUMPTION** — model shape
   validated with owners in Phase 0 **[G§8-2]**.
8. **Consent & guardianship**: guardian↔student links carry consent records (portal, photos,
   WhatsApp, AI) with timestamps — the compliance anchor (§5).
9. **Config-as-rules**: exam-eligibility rules (MDCAT floors, ECAT marking), fee fine rules,
   grading scales are **versioned tenant/board configuration**, never code constants — because
   even official rules conflict year to year **[G§2.4]**.

## 3.3 Integration architecture
- **Payments (facilitation, never merchant-of-record — legally forced [G§3])**: each school/
  academy onboards as sub-biller/merchant; settlement to *their* account; we orchestrate.
  - v1 rails: **KuickPay or PayPro (1Bill super-biller)** + **JazzCash + Easypaisa** redirect +
    **Safepay** (cards, published pricing). Webhook intake → idempotent ledger post →
    WhatsApp receipt. Hourly reconciliation poller + daily statement-diff report (pattern from
    research, endpoints from real aggregator docs) **[G§3]**.
  - Phase-2 rails: Raast QR via acquiring bank (Alfalah 0% MDR), bank host-to-host (HBL Connect).
  - Counter cash stays first-class (receipt printing, day-close, cashier reconciliation).
- **Messaging**: WhatsApp via BSP (**360dialog-class** for cost, or local BSP for PKR billing
  **[G§4]**) with: template registry & category linter (mis-categorization = bans), per-tenant
  opt-in ledger, quality-rating monitor, **cost budgeter** (per-message PKR 3/13; Oct 2026
  service-window chargeability priced in), and **automatic SMS fallback** (masked-sender,
  PTA-registered) for non-WhatsApp/2G parents. Email tertiary; push/in-app free tier.
- **FBR e-invoicing-ready** billing module (SRO 709 integrators) as a config option **[G§6]**.
- **Biometric attendance**: CSV/webhook ingestion for common devices (ZKTeco-class) —
  integration surface, not hardware partnership, in v1 **[G§2.1]**.

## 3.4 Offline & low-bandwidth strategy
- Attendance, counter-collection, and roll-call screens: optimistic local queue (IndexedDB)
  with replay + server-side idempotency; **Last-Writer-Wins with per-field merge for these
  low-conflict flows** — full CRDT is over-engineering for v1 (the research doc contradicted
  itself here; we decide LWW and note the trade-off) **[C§3-16]**. **[D-7]**
- Performance budgets (tested in CI): first load ≤ 200KB JS on portal surfaces; TTI ≤ 5s on
  emulated low-end Android/3G; every list paginated server-side.

---

# 4. Security & compliance architecture (build once, sell forever)

Adopted bar: **PDPB-2023-as-if-enacted + COPPA(2025)/ICO Children's Code essentials** —
currently exceeding Pakistani law, matching buyer trust expectations and expansion needs
**[G§6]**. Concretely:
1. **Tenant isolation**: RLS enforced at DB; cross-tenant test suite in CI (attempted-access
   tests are a phase-exit criterion every phase).
2. **RBAC** from the blueprint (`module.resource.action`, scope = branch) **[CB docs/02]**;
   deny-by-default; support-impersonation only with tenant consent + full audit.
3. **Children's data**: guardian account = consent anchor recorded at enrollment; **no ads, no
   behavioral profiling, no tracking of student accounts — product policy, enforced in code
   paths and stated in the DPA**; data-minimized student profiles; photo/media per-purpose
   consent flags default-off; published retention schedule + deletion/anonymization on
   withdrawal (target ≤14 days — a design target, PDPB-aligned, not current law **[C§3-1]**).
4. **Crypto & hygiene**: TLS 1.3, AES-256 at rest, field-level encryption for CNIC/B-Form,
   Argon2id passwords, MFA for staff/admin, session/device management.
5. **Audit**: immutable audit log for every read/write of student records and every financial
   mutation; the finance ledger is append-only.
6. **AI guardrails**: paid-tier-only for PII; PII-stripping proxy (roll-no pseudonyms) on every
   LLM call; per-school AI opt-in; AI sub-processors disclosed in DPA; OWASP LLM Top-10
   mitigations (prompt-injection filter, RAG chunks tagged with tenant/role metadata,
   human-in-the-loop for grade/fee mutations) **[G§6, G§7, C§2]**.
7. **Ops security**: closed-by-default infra (the Byju's/Unacademy lesson = misconfiguration
   **[G§6]**), quarterly config audits, secrets manager, dependency scanning, backup +
   restore drills, incident-response runbook with client-notification SLA (72h target).
8. **DPA with every tenant**; security page as marketing asset (§6).

---

# 5. AI layer (free-tier-aware, degrade-gracefully by design)

Provider strategy **[G§7, D-8]**: **Gemini** primary (PK-available; Flash-Lite paid tier is
cents/1M tokens); **Groq/Cerebras** free tiers as burst/fallback for non-PII tasks; **no Grok**
(no usable free tier; data-sharing program incompatible with minors' data). Every AI feature
ships with: queue + 429 backoff, runtime quota reading (never hard-coded — Google no longer
publishes fixed quotas), cached/deferred fallback, and a visible "AI unavailable, queued" state
— nothing core breaks when quota dies.

| Feature | Model/tier | Mode | PII |
|---|---|---|---|
| MCQ/paper generation from syllabus (EN/UR) | Gemini 3.5 Flash — free tier OK | batch | none |
| Short-answer grading assist (teacher approves) | Flash-Lite paid, Flash escalation | overnight batch | pseudonymized |
| Report-card comments (EN/UR, teacher-edited) | Flash-Lite paid | nightly batch | pseudonymized |
| Parent-message drafting (bilingual) | 3.5 Flash | interactive, low volume | none (templates) |
| Doubt-resolution RAG chatbot (coaching) | Gemini Embedding + Flash-Lite paid; Groq overflow | interactive | pseudonymized; opt-in |
| Document OCR (B-Form/mark sheets) | Gemini multimodal **paid-tier only from day 1** | interactive | yes → strict path |
| Owner insights (risk/dropout/fee forecast) | classical stats first; LLM only for narrative | batch | aggregate only |

Sequencing: AI is **Phase 4**, after the fee/comms/academic cores prove value — AI is a
differentiator here, not the wedge (competitors' "AI" is mostly vaporware per the teardown, but
so would ours be if shipped before the data exists) **[G§1, C§4]**.

---

# 6. Discoverability & growth layer (SEO/GEO/AEO) — **[G§5, D-9]**

Effort split **~70% classic PK SEO + channels / ~30% GEO**, because Google ≈97% of PK search
and AI referrals are small-but-high-intent; skip llms.txt; schema (Organization/Product/FAQ/
SoftwareApplication) for Google surfaces only.
1. **Free-tool magnets** (build as real product surface, indexable): fee-challan/voucher
   generator, **MDCAT/ECAT aggregate calculators** (rules already in product), date-sheet maker,
   IBCC grade converter — seasonal traffic spikes with direct product adjacency.
2. **Programmatic + comparison content**: city pages (Lahore/Karachi/Faisalabad/…), "best
   school management software in Pakistan 2026" own-listicle, honest "vs" pages for EduSuite/
   eSkooly/PakEduSystem, pricing page in PKR (transparency is rare → citable).
3. **Third-party mentions engine** (the real GEO lever — ~82% of AI citations are third-party):
   PK tech press (ProPakistani/Data Darbar), directory listings (SoftwareSuggest, SaaSworthy,
   G2 free), Quora/LinkedIn answers, YouTube Urdu demo channel.
4. **Sales channels that don't show in analytics**: Facebook school-owner groups + WhatsApp
   referral motion + "how did you hear about us" on every demo form.
5. **Measurement**: GA4 AI-referrer regex, GSC branded-search lift, weekly 25-prompt citation
   panel (ChatGPT/Gemini/Perplexity/AI Overviews) logged to a sheet; revisit paid tooling later.
6. Marketing site = the existing landing architecture **[CB]** extended with the above; fast,
   static, FAQ-rich, current-year titles, comparison tables.

---

# 7. Phased build plan

> Phase gates are hard: a phase exits only when its **exit criteria** — automated tests,
> manual verification, security/performance/accessibility checks, and documentation — are
> **all** met and recorded. "Code exists" ≠ done. Rough sizing assumes a small senior team
> (2–4 eng + 1 design/product); calendar estimates are honest ranges, not commitments.

## Phase 0 — Foundations & validation (3–5 weeks)
**Goal**: kill remaining unknowns; stand up the skeleton everything else lands on.
**Scope**:
- Recruit **3–5 design partners** (≥2 coaching academies, ≥2 schools, ≥1 multi-branch);
  validate: pricing bands, payment-mix reality, teacher revenue-share shapes, Sindh/Punjab
  regulator report formats, onboarding expectations **[G§8]**.
- Commercial groundwork: KuickPay/PayPro aggregator terms; BSP selection; company/tax setup
  for FBR-compliant invoicing.
- Engineering skeleton: monorepo (existing `web/` + new `api/`), NestJS+Postgres+Redis with
  RLS-enforced tenancy, authN/Z (JWT + refresh, MFA), audit-log plumbing, CI/CD with the full
  test/gate harness, IaC, staging + observability.
- Design-system hardening of the prototype (a11y pass, RTL audit, low-end perf baseline).
**Exit criteria**:
- ✅ Tenancy proof: automated cross-tenant access test-suite green (unit+integration).
- ✅ Auth flows E2E (Playwright) incl. lockout/MFA; security lint (deps, secrets) in CI.
- ✅ Perf harness produces low-end-Android/3G budgets on 3 prototype screens.
- ✅ Accessibility: axe CI on shell + auth; keyboard-only walkthrough documented.
- ✅ Design-partner MOUs + interview notes recorded; pricing/rev-share assumptions updated in
  DECISION-LOG.
- ✅ Docs: ADRs for stack/tenancy/hosting; runbook v0; contributing guide.

## Phase 1 — Shared core: money + messaging + people (6–9 weeks)
**Goal**: the wedge — collect fees, message parents — works end-to-end for real tenants.
**Scope**:
- Org/branch/session setup; staff RBAC; student/guardian registry (B-Form/CNIC validation,
  sibling links, consent records); CSV/Excel importers (migration is churn-killer #1 **[G§2.5]**).
- **Finance core**: fee plans, invoice runs, challan generation (PDF, QR), counter collection
  (offline-tolerant), concession engine, arrears carry-forward, defaulter views; double-entry
  ledger; **KuickPay/PayPro + JazzCash + Easypaisa + Safepay** integrations with idempotent
  webhooks + hourly reconciliation + day-close.
- **Comms core**: WhatsApp BSP integration (template registry, opt-ins, quality monitor,
  budgeter), SMS fallback, in-app notifications; automations v1: fee reminder, payment receipt,
  absence alert (wired in P2).
- Owner dashboard v1 (cash position, collection %, defaulters, branch compare) on real data.
**Exit criteria**:
- ✅ Functional: E2E suites — invoice→challan→(each rail)→webhook→ledger→receipt; partial
  payments; concessions; reversal-entry flow. Unit coverage on money math = 100% branches.
- ✅ Integration: sandbox tests against each gateway; duplicate-webhook idempotency tests;
  reconciliation-drift simulation (dropped webhook recovered by poller).
- ✅ Security: finance-mutation audit-log completeness test; RLS suite extended to finance;
  threat-model review of payment webhooks (spoofing/replay) signed off.
- ✅ Performance: counter-collection flow ≤60s task-time on low-end device (manual timed
  protocol ×5 users); challan batch for 1,500 students ≤5 min.
- ✅ Accessibility: axe green + screen-reader pass on fee + registry screens.
- ✅ Manual UAT: one design-partner runs a **real monthly billing cycle** in parallel with
  their old process; discrepancies reconciled to zero.
- ✅ Docs: accountant + front-desk user guides (EN/UR), gateway ops runbook, API docs.

## Phase 2 — Coaching vertical (6–8 weeks)
**Goal**: a coaching academy runs entirely on the platform (the white-space launch).
**Scope**: lead funnel (sources incl. CTWA attribution, counselor queues, follow-up
automations); batches (shifts, capacity, mid-join, transfer, per-batch installments);
**test-series engine v1** (item bank w/ negative-marking config, paper blueprints,
MDCAT/ECAT-pattern mocks, manual + CSV marks, OMR-sheet PDF generation + scan-import v1,
rank/percentile + topic analytics, parent/student result WhatsApp); teacher revenue-share
computation; student/parent portals (coaching views); multi-branch dashboards.
**Exit criteria**:
- ✅ E2E: lead→demo→enroll→installments→mock→OMR import→rank→WhatsApp result.
- ✅ Property-based tests on scoring/negative marking/percentiles; aggregate calculators
  match published MDCAT/ECAT formulas (config-versioned) **[G§2.4]**.
- ✅ Perf: 10k-attempt rank computation ≤30s; item-bank search <300ms P95.
- ✅ Security: portal students can access only their own attempts (RLS suite extension).
- ✅ Manual UAT: a design-partner academy conducts a **real Sunday mock** end-to-end (paper →
  OMR scan → results published same day). This is the phase's flagship proof.
- ✅ A11y + docs (counselor/owner guides, test-series authoring guide).
- ✅ **Limited production launch: first paying coaching tenants onboarded.**

## Phase 3 — School vertical (7–10 weeks; overlaps P2 tail)
**Goal**: a school runs the academic year — timed so result-card output lands before the
2026-cycle exam results season.
**Scope**: admissions pipeline (application→test→merit→enrollment — prototype flow hardened
**[CB]**); attendance (class + period modes, biometric CSV/webhook ingestion, absence
automations); timetable + substitution engine (prototype logic productionized); gradebook →
**result cards with dual legacy/IBCC-2026 rendering** + term reports; exams/date sheets/roll-
number slips; certificates (SLC/character w/ serial registers); parent portal (school views);
regulator-ready reports (PEIRA/PEPRIS/PSRA data exports); library/transport-lite.
**Exit criteria**:
- ✅ E2E: enroll→attend→assess→result card (both formats verified against IBCC published
  scale)→promote/session-rollover; substitution suggestion correctness tests.
- ✅ Golden-file tests: result cards, SLC, challans (pixel/PDF snapshots, EN+UR).
- ✅ Integration: biometric ingestion with duplicate/late-punch handling.
- ✅ Perf: attendance mark for a 45-student class ≤45s task-time; timetable generation for
  30 sections <10s.
- ✅ Security: guardian sees only linked children (RLS suite extension); certificate serial
  integrity (append-only) test.
- ✅ Manual UAT: partner school runs one full term cycle incl. printed result cards signed
  off by the principal.
- ✅ A11y + bilingual template review by a native Urdu reviewer.
- ✅ **School tenants onboarded; both verticals live.**

## Phase 4 — AI layer (4–6 weeks)
**Goal**: the differentiators, on the degradation architecture of §5.
**Scope**: question/paper generator; grading assist; report-card comments; bilingual
parent-message drafting; doubt-resolution RAG (coaching, opt-in); PII-stripping proxy; quota
budgeter + fallback chain; per-school AI opt-in + DPA updates.
**Exit criteria**:
- ✅ Quota-exhaustion chaos test: with Gemini 429-ing, every feature queues/degrades visibly;
  zero hard failures in core flows.
- ✅ PII audit: automated test proves no name/phone/CNIC/photo leaves in any LLM payload.
- ✅ Quality gates: teacher-rated acceptance ≥70% on generated questions/comments in partner
  pilots (measured, not asserted); prompt-injection test-suite (OWASP LLM01) green.
- ✅ Cost telemetry per feature per tenant; documented unit economics.
- ✅ Docs: AI features guide + data-flow disclosure for DPAs.

## Phase 5 — Discoverability & growth (4–6 weeks, parallelizable with P4)
**Goal**: the §6 engine live and measured.
**Scope**: marketing site expansion (features/pricing/comparisons/city pages), free tools
(challan generator, aggregate calculators, grade converter), blog + FAQ architecture, GBP,
directory/press/mention campaign, YouTube Urdu demos, citation-panel + GA4/GSC measurement,
demo-booking + WhatsApp sales funnel, in-product referral hooks.
**Exit criteria**:
- ✅ Lighthouse ≥95 perf/SEO on all marketing routes; schema validates; sitemap/robots clean.
- ✅ Free tools indexed and functional standalone; calculators unit-tested against §2.4 rules.
- ✅ Measurement live: citation panel week-1 baseline recorded; GA4 AI-referrer segmentation.
- ✅ ≥10 third-party mentions/listings live (directories, press, listicles).
- ✅ Docs: content calendar + SEO runbook.

## Phase 6 — Hardening, scale & compliance proof (4–6 weeks)
**Goal**: earn "production-grade" against §8's bar, at target scale.
**Scope**: load/soak testing (target: 500 tenants, 300k students, result-day + fee-due-day
peaks); backup/restore + DR drills; rate limiting/abuse controls; penetration test (external);
data-lifecycle automation (retention/deletion); DPA/ToS/privacy finalization; support desk
(Urdu WhatsApp) with SLAs; billing/subscription automation incl. FBR-ready invoices; status
page; on-call rotation.
**Exit criteria**:
- ✅ Load: fee-due-day simulation (10k concurrent parents, webhook storms) P95 <500ms API;
  result-day portal spike handled with graceful queueing.
- ✅ External pentest: no highs open; mediums triaged with dates.
- ✅ DR: restore drill meets RPO ≤15min / RTO ≤4h, evidenced.
- ✅ Deletion pipeline verified end-to-end (student erasure → backups aging out documented).
- ✅ A11y: WCAG 2.1 AA audit on the 20 highest-traffic screens.
- ✅ Docs: full admin manual (EN/UR), security whitepaper (sales asset), incident runbooks.
- ✅ **General availability.**

## Phase 7 — Post-GA growth options (deliberately unscheduled)
Raast QR + bank host-to-host rails; video/content hosting for coaching (HLS low-bitrate);
white-label academy apps; franchise royalty suite; Urdu-first UI; India/Gulf expansion
(compliance lift per **[G§6]**); self-hosted Urdu models (Qalb-class) if unit economics favor
it; marketplace/API ecosystem. Each gets its own mini-plan; none blocks GA.

---

# 8. The quality bar, made checkable (applies to every phase)

- **Ease of use**: task-time protocols with real non-technical staff (fee collect ≤60s,
  attendance ≤45s/class, inquiry log ≤30s); zero-training test — a front-desk user completes
  core tasks with no manual, observed.
- **Low-end reality**: CI perf budgets on throttled 3G/low-end Android profiles; portal JS
  ≤200KB first load; every table server-paginated; offline queues on the three field flows.
- **Feature depth**: parity checklist tracked against EduSuite/PakEduSystem/Proctur feature
  matrices **[G§1]** — reviewed at every phase gate.
- **No broken core flows**: E2E suites are release-blocking; error budgets + Sentry triage SLA.
- **Accessibility**: axe in CI + manual screen-reader/keyboard audits at each gate; WCAG 2.1 AA
  by Phase 6.
- **Minors' data**: the §4 controls, tested (RLS suites, PII-egress tests, audit completeness,
  deletion drills) — evidence retained per phase.

# 9. Top risks & mitigations (honest register)

| Risk | Likelihood | Mitigation |
|---|---|---|
| Aggregator (KuickPay/PayPro) commercial terms unworkable for small schools | M | Two-aggregator strategy + wallet rails independent of 1Bill; counter-cash always works **[G§8-6]** |
| WhatsApp Oct-2026 pricing change breaks comms unit economics | M | Budgeter + credit wallets from day 1; SMS/push substitution logic; costs passed through transparently **[G§4]** |
| PDPB enacts with hard localization on a short fuse | M | Migratable architecture (§3.1); in-country hosting pre-scoped in Phase 6 docs **[G§6]** |
| Exam-rule volatility (MDCAT/ECAT specifics conflict even in official-adjacent sources) | H | Rules-as-versioned-config + per-cycle verification checklist against pmdc.pk/UET **[G§2.4]** |
| Churn from failed onboarding (the documented industry killer) | H | Assisted onboarding + importers as P1 scope, not afterthought; Urdu WhatsApp support; 30-day trials **[G§2.5]** |
| Free-tier AI quota collapse | H (certain, eventually) | §5 architecture: paid-tier PII path is already paid; everything else queues/degrades; cost ceilings per tenant **[G§7]** |
| Incumbent response (EduSuite price cut / feature copy) | M | Wedge on coaching white space + trust/support + 2026-readiness, where incumbents are structurally slow **[G§1]** |
| Two-vertical scope overwhelms a small team | M | Hard phase gates; coaching ships first alone; school vertical reuses ≥60% core; Phase 7 items refused until GA |

---

*Companion docs: [`RESEARCH-CRITIQUE.md`](./RESEARCH-CRITIQUE.md) · [`RESEARCH-GAPS.md`](./RESEARCH-GAPS.md) · [`DECISION-LOG.md`](./DECISION-LOG.md) · existing UX/domain blueprints in [`docs/`](./docs/00-README.md) and [`CODEBASE.md`](./CODEBASE.md).*
