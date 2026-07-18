# Deliverable 1 — Critique of `research.md`

> Produced 18 July 2026. Method: full-document read + claims inventory by a dedicated analysis
> agent, then independent external verification of every material claim category by six parallel
> research agents using current (2025–2026) primary sources. Verification evidence and URLs are
> collected in [`RESEARCH-GAPS.md`](./RESEARCH-GAPS.md); the reasoning behind decisions taken on
> the back of this critique is in [`DECISION-LOG.md`](./DECISION-LOG.md).

---

## 1. What the document actually is

`research.md` (5,383 lines, ~513 KB) is **not a single research report**. It is a concatenation of
**~12 separately generated AI deep-research exports** (Gemini Deep-Research-style), pasted together
without headings, deduplication, or a reference list:

| # | Lines (approx.) | Topic |
|---|---|---|
| 1 | 1–725 | Pakistan school ERP/SIS market report (vendor scorecard, regulatory shocks) |
| 2 | 727–1190 | Coaching/test-prep software market report |
| 3 | 1191–1654 | **Verbatim duplicate of #2** |
| 4 | 1655–2247 | Regulatory/exam compliance (IBCC grading, MDCAT/ECAT, PDPB/PECA, CNIC validation) |
| 5 | 2248–2981 | Payments architecture (rails, challan/PSID lifecycle, PCI-DSS, FBR invoicing) |
| 6 | 2982–3423 | "Shippable AI" (NCP AI mandate, Urdu NLP, essay grading, OWASP LLM) |
| 7 | 3424–3717 | OMR/assessment engineering |
| 8 | 3719–4011 | **Verbatim duplicate of #7** |
| 9 | 4013–4127 | Admissions/CRM workflows |
| 10 | 4129–4243 | **Verbatim duplicate of #9** |
| 11 | 4245–4322 | Compliance/finance/analytics spec |
| 12 | 4324–4890 | PRD #1 (dual-mode LMS) |
| 13 | 4891 | Competitive teardown (single mega-line) |
| 14 | 4893–5320 | Pricing/willingness-to-pay + SaaS unit economics |
| 15 | 5321–5384 | PRD #2 (dual-mode enterprise LMS) |

Structural defects that disqualify it as an evidence base **as-is**:

- **~20–25% of the file is verbatim duplication** (three whole reports pasted twice).
- **All 116 `[cite: N]` markers are dangling.** The numbered works-cited lists were never exported;
  citation numbers restart per report, so they cannot be reconstructed or cross-matched.
- Inline sources include **vendor blogs cited as authority for government policy** (e.g.
  learnova.pk cited for the NCC AI mandate), unofficial domains, and unverifiable deep links.
- The document itself admits one of its "vendors" (**Taleemia**) is a search false-positive — 
  direct evidence that its generation process was exposed to hallucination.
- The two PRDs at the end **contradict each other** (per-student pricing vs flat-tier pricing;
  LWW vs CRDT offline sync) — they were clearly generated independently and never reconciled.

**Verdict: treat `research.md` as a hypothesis catalog, not a source.** That said, external
verification shows its hit-rate is *far better than its form suggests* — much of it checks out.

---

## 2. What holds up (externally verified as TRUE)

The following material claims were verified against current primary/authoritative sources
(details + URLs in `RESEARCH-GAPS.md` §§1–6):

**Payments & fees**
- WhatsApp Business Platform moved to **per-message billing on 1 Jul 2025**; Pakistan rates
  ≈ **$0.0100 utility/authentication (~PKR 2.8)** and **$0.0473 marketing (~PKR 13.2)**; the
  **72-hour free Click-to-WhatsApp window** is real. ✔
- The doc's "future" claims that looked like extrapolation are **real announced changes**:
  **token-based billing (~$2/1M tokens) for Meta Business Agent from 1 Aug 2026** and
  **service/in-window utility messages becoming chargeable from 1 Oct 2026** (announced 1 Jul 2026). ✔
- **Raast P2M subsidy**: PKR 3.5B, PSP&OD Circular 03/2025, covering 1 Sep 2025 – 30 Jun 2026;
  **0.25% cap** on what REs may charge merchants; **Bank Alfalah 0% MDR** on Raast QR. ✔
- **Finance Act 2026** cut §236Y advance tax on international card transactions **5% → 0.5%**
  effective 1 Jul 2026. ✔
- **PCI-DSS v4.0.1 fully mandatory 31 Mar 2025**; SAQ A vs SAQ A-EP scoping as described. ✔
- **DCB crisis** substance: SBP froze ~US$34M; **Google** ended carrier billing in PK on
  1 Dec 2022 (the **Apple** half of the claim is uncorroborated). ✔ (partial)
- **KuickPay is real** (1Link-partnered super-biller; claims 2,000+ education billers); the
  1Bill/PSID challan lifecycle the doc describes matches how the rail actually works, and
  **aggregator-mediated sub-biller onboarding** is the correct integration path. ✔

**Exams & academics**
- **MDCAT 2026**: date **Sunday 16 Aug 2026**; aggregate **10% Matric + 40% HSSC + 50% MDCAT**;
  **180 MCQs, no negative marking**; **65% HSSC floor** (raised from 60%); **NADRA Juvenile
  Registration Certificate for under-18s**; **provincial-domicile centre restriction with the
  Sindh→Islamabad exemption**. ✔
- **ECAT (UET)**: 100 MCQs / 400 marks, +4 per correct; aggregate **17/50/33**. ✔ (but see §3)
- **NCP Grades 9–12 rollout**: notified 14 Jun 2023; Grades IX & XI from AY2024, X & XII from
  AY2025. ✔
- **IBCC 10-point grading + pass mark 33%→40%**, phased from 2026 exams — real, and (our
  addition) a live product differentiator, since legacy PK software still prints divisions. ✔

**AI/Urdu NLP** — the doc's most surprising wins:
- **Qalb** (LLaMA-3.1-8B continued-pretrain, 1.97B-token bilingual corpus) is a **real model**
  (arXiv 2601.08141; weights on Hugging Face), and **Alif** is its real predecessor. ✔
- The **97.44 char-BLEU Roman-Urdu→Urdu transliteration** figure is a **correctly quoted real
  result** (arXiv 2503.21530, ACL LoResMT 2025). ✔
- OWASP LLM Top-10 (2025) guidance and the RAG metadata-permission pattern are sound practice. ✔

**Competitors** — the scorecard names are largely real:
- **EduSuite, SIMSIN, eSkooly, Ilmversity, eSchool.pk, Tecveq, PakEducate/PakEduSystem,
  Learnova, Maqsad, KIPS, Nearpeer, Taleemabad, Classplus, Teachmint, Proctur** all exist. ✔
- **PakEduSystem's published tier pricing (PKR 1,500→15,000/mo) and Learnova's tiers
  (PKR 12k/15k/25k) match the doc exactly** — the doc evidently read their live sites. ✔

**Market macro (directionally)**
- Cash/wallet dominance, marginal card penetration, WhatsApp-first parent comms, fee-recovery
  as the #1 pain, and low-cost private-school price sensitivity are all corroborated by SBP
  FY25 data, vendor behavior, and LEAPS-class research. ✔ (exact figures unverifiable — §4)

---

## 3. What is wrong, contradictory, or premature

**Regulatory fabrications / prematurity (highest-stakes errors):**
1. **"Personal Data Protection Act 2026" — does not exist.** The PDPB (final draft May 2023) is
   **still not enacted** as of 18 Jul 2026; the NCPDP commission it creates does not exist. The
   doc's "72-hour breach notification to the Pakistan Digital Authority" and "erasure within 14
   business days" obligations are **not current Pakistani law** — the numbers are imported from
   GDPR-style drafting. (We still adopt them as *design targets*; see the plan.)
2. **Data-localization mandate ("Data Governance Policy 2026", PTCL Cloud hosting requirement)** —
   no binding localization requirement on private-sector student data exists today; the Cloud
   First Policy's residency tiers cover **government** data. Localization *is* in the PDPB draft,
   so it's a sound *forward hedge* — but the doc states it as present-tense law.
3. **"SBP circular replacing RTGS OTC with Raast OTC by 30 Sep 2025"** — no such circular found;
   likely fabricated.
4. **MDCAT "80% in Grades 9–10" floor** — the doc **contradicts itself three ways** (debunks it
   at L1760–1765, asserts it at L4537 and L5321, softens it to a "configurable warning" at
   L4876). Externally it appears only on prep-site secondary sources, not pmdc.pk. Treat as
   "probable-but-unconfirmed; make it a configurable validation rule, never hard-coded."
5. **ECAT negative marking** — internally contradictory (+4/−1 at L1778 vs "no negative marking"
   at L3165); external sources also conflict for the 2026 cycle. Same treatment: configurable.
6. **ECAT "Intermediate Part-I marks only"** — unverified by any current source; historically
   true only when Part-II results were pending. Soften.

**Competitive errors:**
7. **Tecveq mis-positioned** — the doc claims "enterprise/universities, custom SLAs"; Tecveq's
   actual product targets **K-12 schools**.
8. **SIMSIN domain** is `simsin.com.pk`, not `simsin.com`; its "1,000+ projects / 250k students"
   figures are self-reported and internally inconsistent across the doc's own sections.
9. **TaleemPro appears as three different products with three different prices** across sections
   (UK madrasah SaaS at £25–50 vs taleempro.pk at PKR 1,499/mo vs a lifetime PKR 39,999) —
   unreconciled entity confusion.
10. **Classplus/Teachmint cost figures differ by ~10×** between sections (Year-1 TCO
    PKR 1.2–3.5M vs INR-converted PKR 23k–330k/yr). Neither is verifiable; both vendors hide
    pricing. Unusable as stated.
11. **OMR vendor list (EFSoft, Nouve Solutions, BeaconEdge, Taqlio)** — none independently
    verifiable; high hallucination risk. (Real, verifiable OMR tooling exists — see gaps doc.)
12. The **"verified installed base" column of the vendor scorecard is not verified by anything**
    — every number in it is self-reported vendor marketing.

**Internal arithmetic / plausibility failures:**
13. **Sector-funding total "$7.52M cumulative"** is near-impossible against the doc's own
    member figures (Maqsad $4.9M + Taleemabad $2.3M ≈ $7.2M alone, before every other venture).
14. **"25.5M captive students" across 17 school networks** in the CCP claim exceeds plausible
    total private-school enrollment — off by roughly an order of magnitude.
15. The **TAM calculation (≈US$1.01M/yr)** silently contradicts the doc's own pricing sections
    and its own vendor scorecard's revenue implications; its inputs (60,900 schools × 11%
    digitized × PKR 3,500/mo) are stacked unsourced estimates.
16. **Its own two PRDs disagree** on pricing model (per-student PKR 150/250/350 vs flat
    PKR 1,500–15,000 + PKR 10–15/student) and offline sync strategy (LWW vs CRDT).

**Technology-recommendation weaknesses:**
17. The Django/Celery/1Link code (L2491–2539) hits a **fabricated-looking API endpoint**
    (`api.1link.net.pk/v1/1bill/payment-query/...`) — 1Link does not expose a public API of that
    shape to non-FI SaaS vendors; integration is via aggregators. The *pattern* (idempotent
    ledger writes + hourly reconciliation poller) is correct; the concrete code is illustrative
    fiction and must not be inherited as an integration spec.
18. The stack implied by the code samples (Django + Celery) is **asserted, never argued**, and
    conflicts with the existing front-end investment (Next.js/TypeScript — see `CODEBASE.md`).
    Stack choice is re-decided from scratch in the master plan.
19. The AI sections assume **fixed, quotable Gemini free-tier limits**. As of mid-2026 Google
    **no longer publishes fixed free-tier quota tables** (limits are dynamic, per-project) and
    the free tier **trains on inputs with human review** — a constraint the doc never connects
    to its own child-data-protection section. This materially changes AI architecture (paid
    tier for any PII; free tier only for non-PII batch work).

---

## 4. What is missing entirely

1. **SEO/GEO/AEO** — nothing on discoverability, despite it being core to a marketed product.
   (Closed in `RESEARCH-GAPS.md` §5: the decisive finding is that **third-party mentions, not
   owned pages, drive AI-engine citations** — and that PK buyer discovery runs through Google +
   Facebook groups + WhatsApp referrals; llms.txt is a waste; schema helps Google surfaces only.)
2. **Churn/switching behavior and support economics** — the doc prices and features competitors
   but never asks why schools abandon software (poor onboarding, data-migration failure,
   teacher data-entry resistance, parallel paper culture). This reshapes GTM more than any
   feature list.
3. **Security-as-trust as a competitive axis** — no mention of the **PowerSchool breach**
   (~60M records, ransom paid, re-extortion 2025) or the Unacademy/Byju's incidents, which are
   the strongest available sales narrative for a security-serious new entrant.
4. **Device/network reality** — no data on the audience's phones. Verified: Android ≈ 92% of
   mobile OS; smartphone usage ~72% but **2G-device share rose to ~52% in 2025**; SMS fallback
   is therefore non-negotiable and the parent surface must be WhatsApp/SMS-first, app-second.
5. **Concrete tenancy decision** — multi-tenant is implied but never decided or justified.
   (Decided in the plan: shared-schema + Postgres RLS; per-tenant DB escape hatch later.)
6. **Merchant-of-record legality** — the doc engineers challan flows but never addresses that
   **an unlicensed SaaS cannot pool parents' funds under SBP PSO/PSP rules** (PKR 200M capital
   to license). Facilitation with settlement to each school's own account is the only compliant
   v1 model — a structural constraint on the entire fee product.
7. **COPPA (as amended 2025) / ICO Children's Code as the product bar** — the doc gestures at
   child protection but misses the current international baselines that serious buyers (and
   any future expansion) will judge against.
8. **India DPDP / Gulf expansion compliance costs** — absent entirely.
9. **The existing codebase** — the doc was clearly written without reading `CODEBASE.md`; none
   of its PRDs acknowledge that a complete Next.js UI prototype already exists with a settled
   design system and dual-mode UX. The plan below treats that prototype as the UX reference
   implementation, not a throwaway.

---

## 5. Bottom line for the build plan

- **Use with confidence** (verified): WhatsApp economics & 2026 pricing roadmap; challan/1Bill
  aggregator model; Raast trajectory; MDCAT/NCP/IBCC specifics (with two flagged exceptions);
  the existence and shape of the PK competitor field; Urdu-NLP feasibility; fee-recovery as the
  wedge; PCI-DSS scoping.
- **Use as design targets, not law**: PDPB Sec. 14 child-data duties, breach/erasure timelines,
  data localization.
- **Discard**: the doc's TAM math, install-base "verifications", OMR vendor list, both PRDs'
  pricing models as-written, the Django/Celery integration code, all dangling citations, and
  every internally contradicted number until independently re-verified.
- **Add** (net-new research, closed in `RESEARCH-GAPS.md`): discoverability (SEO/GEO/AEO),
  churn/support economics, security-as-trust, device reality, tenancy, MoR legality, current
  AI free-tier truth, children's-data baselines, expansion compliance.
