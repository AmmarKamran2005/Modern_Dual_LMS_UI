# Deliverable 4 — Decision Log

> Running record of the material decisions taken during the research-verification and planning
> pass of 18 July 2026, with reasoning. References: **[C]** `RESEARCH-CRITIQUE.md`,
> **[G§n]** `RESEARCH-GAPS.md`, **[MP§n]** `MASTER-PLAN.md`, **[CB]** `CODEBASE.md`.

---

### D-1 · Treat `research.md` as a hypothesis catalog, not an evidence base
**Decision**: No claim from `research.md` enters the plan without independent verification.
**Why**: Full-document analysis found it is ~12 concatenated AI deep-research exports with
~20–25% verbatim duplication, 116 dangling citations, ≥6 hard internal contradictions, and one
self-admitted hallucinated vendor. **However**, external verification showed a high hit-rate on
specifics (WhatsApp tariffs, Raast circulars, MDCAT rules, Urdu-LLM papers all real) — so it
was worth mining, not discarding. **[C§1–2]**

### D-2 · `CODEBASE.md` accepted as accurate; the prototype is an asset, not a draft
**Decision**: The existing Next.js UI prototype (45 routes, design system, dual-mode UX,
portals, admissions flow) is the **UX reference implementation** the product hardens, and its
front-end stack is retained.
**Why**: Verified accurate against the repo; it de-risks the single most subjective layer
(what non-technical staff see daily) and encodes decisions already user-reviewed. Rebuilding
it would burn the only finished layer for zero information gain. **[CB, MP§3.1]**

### D-3 · Coaching vertical launches first; school vertical follows within one plan
**Decision**: Phase 2 = coaching GA; Phase 3 = school GA; both on one shared core.
**Why**: Verified white space — no proven PK-native coaching-management product exists, while
school ERP has 10+ live competitors; KIPS's franchise-LMS model proves segment demand. The
school entry is time-boxed by a real trigger (IBCC-2026 grading breaks legacy result cards)
rather than head-on feature war. Trade-off: two verticals stretch a small team — mitigated by
hard phase gates and ≥60% shared core. **[G§1.2, G§2.5, MP§1.1]**

### D-4 · Multi-tenant SaaS, shared schema + Postgres RLS
**Decision**: Single database, `tenant_id` everywhere, RLS-enforced; per-tenant DB reserved as
a future enterprise option. Explicitly a *marketed multi-customer product* (the SEO/GEO brief
already implied it; research confirmed the unit economics require it).
**Why**: At PKR 1,500–15,000/mo price points, only shared-schema economics work; it's the
consensus pattern for many-small-tenant SaaS; RLS gives a testable isolation boundary (CI
cross-tenant suites at every phase gate). **[G§2.4, MP§1.4]**

### D-5 · Stack: TypeScript end-to-end (NestJS/Fastify + Postgres 16 + Redis/BullMQ), keep Next.js front end
**Decision**: One language across the product; modular monolith with queue-heavy architecture.
**Why**: Shared types/Zod schemas with the existing front end; the deepest hiring pool in PK;
DI/module structure gives future service seams without microservice overhead now. Considered:
Django/Celery (implied by research.md's code — splits the team across two languages; its code
sample also targeted a fabricated 1Link endpoint) and ASP.NET (earlier blueprint option —
thinner local talent pool). Both viable; neither beats TS-everywhere on team leverage.
Postgres over anything exotic: finance integrity + RLS tenancy + JSONB flexibility. **[MP§3.1, C§3-17/18]**

### D-6 · Host in a PK-latency-acceptable managed region now; architect for in-country migration
**Decision**: Managed cloud (Bahrain-class region), IaC, no region-locked proprietary data
services; in-country (PTCL-class) migration pre-scoped, executed if/when PDPB localization
becomes law.
**Why**: Verified: **no binding localization law exists today** (the doc's "Data Governance
Policy 2026 mandate" is not in force; Cloud First Policy covers government data), but the PDPB
draft contains localization — so we buy managed-service velocity now and keep the exit cheap.
**[G§6, C§3-2]**

### D-7 · Offline strategy: LWW + idempotent replay on three field flows; no CRDTs in v1
**Decision**: Offline queues for attendance, counter collection, roll-call; last-writer-wins
with per-field merge; server idempotency keys.
**Why**: These flows are low-conflict by nature (one cashier per counter, one teacher per
register). research.md contradicted itself (LWW in one PRD, CRDT in the other); CRDTs add
complexity with no measurable benefit at this conflict profile. Revisit only with evidence.
**[C§3-16, MP§3.4]**

### D-8 · AI: Gemini-first with paid-tier PII boundary; Groq/Cerebras fallback; no Grok
**Decision**: Free tier only for non-PII batch generation; **anything touching student data
runs paid-tier (Flash-Lite-class, cents/1M tokens) under a DPA with PII-stripping**; every AI
feature queues/degrades on 429; quotas read at runtime, never hard-coded; per-school opt-in.
**Why**: Verified: Gemini free tier trains on inputs with human review and Google's own terms
bar sensitive data; Google stopped publishing fixed free-tier quotas (so hard-coding them is
architecture-by-rumor); Grok has no standing free tier and its $150/mo program requires
permanent data-sharing — a categorical misfit for minors' data. The upgrade path is a billing
flip, satisfying the "degrade gracefully / migrate to paid" requirement. **[G§7, G§6, MP§5]**

### D-9 · Compliance bar: build to PDPB-2023 + COPPA(2025)/ICO Children's Code now
**Decision**: Guardian-anchored consent, data minimization, **no ads/profiling/tracking of
students ever**, published retention + deletion (≤14-day target), audit logs, DPAs, 72h breach
commitment — adopted as product policy ahead of Pakistani law.
**Why**: Verified: Pakistan has **no enacted DPA law today** (the doc's "PDP Act 2026"/"PDA"
claims are premature), but PDPB Sec. 14 is coming, buyers already judge on trust (PowerSchool/
Byju's breaches; eSkooly support collapse), and India/Gulf expansion demands it anyway. Cost of
early adoption is low; retrofit cost is high. **[G§6, C§3-1/2]**

### D-10 · Payments: facilitation model only; 1Bill-via-aggregator as the flagship v1 rail
**Decision**: Never hold parent funds (no merchant-of-record); each institute settles to its
own account via KuickPay/PayPro sub-biller + JazzCash/Easypaisa + Safepay; counter cash stays
first-class; Raast/bank host-to-host in Phase 7.
**Why**: Verified: SBP PSO/PSP rules make unlicensed aggregation illegal (PKR 200M capital to
license); aggregator-mediated 1Bill is how the rail actually onboards schools (research.md's
direct-1Link API code was fiction); incumbents use the same pattern. **[G§3, C§3-17]**

### D-11 · Messaging: WhatsApp-first with SMS fallback as a hard requirement, costs metered
**Decision**: BSP-mediated WhatsApp with template linting/opt-in ledger/quality monitoring;
masked-SMS fallback; per-tenant credit wallets; Oct-2026 Meta pricing change priced in now.
**Why**: Verified: per-message economics (~PKR 3 utility / ~13 marketing), the 2026 billing
roadmap is real (announced 1 Jul 2026), and **~52% of active PK devices are 2G-class** — a
WhatsApp-only design silently excludes half the parents. "Unlimited messaging" pricing would
be a self-inflicted wound. **[G§4, G§2.5]**

### D-12 · Growth: 70/30 classic-SEO/GEO split; free tools as the content spearhead
**Decision**: City pages, comparison listicles, PKR-transparent pricing page, challan/aggregate
calculator tools, GBP, YouTube Urdu, directory/press mention campaign; weekly manual AI-citation
panel; **skip llms.txt**; schema for Google surfaces only.
**Why**: Verified: Google ≈97% of PK search; AI citations come ~82% from third-party mentions
(not owned pages); llms.txt is unhonored by every major engine; PK buyers actually decide in
Facebook groups and WhatsApp referrals — which are sales channels, not crawl targets. **[G§5]**

### D-13 · Exam/board rules are versioned configuration, never code constants
**Decision**: MDCAT/ECAT eligibility floors, negative marking, aggregate formulas, IBCC scales,
fine rules — all tenant/board-versioned config with a per-cycle verification checklist.
**Why**: Even "official" specifics conflict across sources and cycles (80% SSC floor, ECAT
negative marking, exam duration all unresolved at primary-source level); hard-coding them
would ship confidently wrong behavior. **[G§2.4, C§3-4/5/6]**

### D-14 · Flagged business assumption: Pakistan-first
**Decision**: Plan assumes PK-first GTM (localization, payments, compliance all PK-shaped),
with India/Gulf as a Phase-7 option.
**Why**: Every layer of the verified research and the existing product's localization points
there; this is the one genuine business-level fork research cannot fully close. **If the owner
intends a different first market, MP§1.4, §3.3, §4 and D-9/D-10/D-11 must be revisited** —
flagged rather than asked, per the working method. **[MP§1.4]**

### D-15 · Deliverables placed at repo root, blueprints preserved
**Decision**: `RESEARCH-CRITIQUE.md`, `RESEARCH-GAPS.md`, `MASTER-PLAN.md`, `DECISION-LOG.md`
live at `EduSphere-360/` root beside `research.md`/`CODEBASE.md`; the earlier `docs/` UX
blueprint remains authoritative for screen-level design and is cross-referenced, not duplicated.
**Why**: One discoverable set; no divergence between two competing plans. The master plan
supersedes `docs/15-roadmap-ux.md`'s phase list where they conflict (that roadmap predates
this research). 
