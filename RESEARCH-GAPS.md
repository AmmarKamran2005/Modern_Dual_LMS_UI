# Deliverable 2 — Gap-Closing Research (verified, sourced)

> Produced 18 July 2026 by six parallel research agents working from current primary sources.
> Each section lists the load-bearing findings the master plan depends on, with URLs. Where a
> claim could not be verified, it is flagged rather than smoothed over.

---

## 1. Competitive landscape (verified)

### 1.1 Pakistan school ERP/SIS — real, active vendors

| Vendor | Status | What matters |
|---|---|---|
| **EduSuite** (edusuite.pk) | Verified, active | Cloud ERP; free ≤50 students; **PKR 30–50/student/mo**; JazzCash/EasyPaisa/SadaPay/HBL integrations; WhatsApp-native vouchers/attendance/results; Urdu support. Dominates the niche's SEO with self-referential "best software" blogs. No independent install-base evidence. |
| **SIMSIN** (simsin.com.pk — *not* .com) | Verified | Since 2007 (Arwaj, Karachi); claims 250+ schools / 200k+ students (self-reported); ERP + websites + BPO services; no public pricing. |
| **eSkooly** (eskooly.com / .pro) | Verified — reputation problems | "Free forever" ERP; premium ~$8/mo; **Trustpilot/Capterra reviews report non-delivery, ignored support, unhonored refunds, broken SMS**; one reviewer alleges the codebase is rebranded InfixEdu. Huge top-of-funnel, weak trust — an exploitable axis. |
| **Ilmversity** (ilmversity.com) | Verified | LMS+ERP positioning, case studies, no public pricing or install-base evidence. |
| **PakEduSystem / PakEducate** | Verified, early-stage | Live tiers **PKR 1,500/mo (75 students) → PKR 15,000/mo (1,000)**; 3-year price-lock "founding school" offer; bilingual; "500+ schools" claim unsupported. |
| **Learnova** (learnova.pk) | Verified, very new | "AI-native Education OS"; NCP-2026/OBE compliance angle; tiers PKR 12k/15k/25k; **zero visible customers**. |
| **Tecveq** (tecveq.com) | Verified — doc mis-positioned it | Sahiwal dev shop; LMS targets **K-12** (not universities); WhatsApp-menu parent access without an app; "500+ schools" unverifiable. |
| Others (live) | — | eSchool.pk (SaaS + self-host), Educationist.pk (PKR 3,000/mo ≤300 students; 5,000 unlimited), ezSchoolERP (from ~PKR 3,000/mo), Smart Campus (PKR 7,000–40,000/mo), Skoo.pk, SchoolPK.org, Veevo "Scholastic", Tier3, SowaanERP. |

Non-competitors incorrectly implied by adjacent lists: **SparkoSol** (services house, no school
product), **LearnOBots** (STEM kits, not SIS).

Sources: https://www.edusuite.pk/pricing-and-plans/ · https://simsin.com.pk/ ·
https://www.trustpilot.com/review/eskooly.pro · https://www.capterra.com/p/183101/eSkooly/reviews/ ·
https://pakedusystem.pk/ · https://learnova.pk/ · https://tecveq.com/best-lms-for-schools/ ·
https://educationist.pk/ · https://smartcampuspk.com/pricing

### 1.2 Coaching/tuition management — **the white space**

- India: **Classplus** (white-label tutor apps; quote-based ₹8k–₹50k+/yr + content commissions),
  **Teachmint** (pivoted to full "Integrated School Platform" + AI hardware; acquired
  MyClassCampus ERP), **Proctur** (coaching-first ERP, 4,000+ institutes claimed), Classpro,
  AcademyFlow. None publish real pricing.
- **Pakistan-native coaching-management B2B software effectively does not exist as a proven
  product.** Only Learnova (new, customer-less) targets MDCAT/ECAT/CSS academies; EduSuite and
  PakEduSystem stretch "academy" marketing. PK test-prep consumer apps (Maqsad — $4.9M raised,
  4M+ downloads claimed; Nearpeer; KIPS) are B2C, not academy tooling.
- **KIPS is the segment's scale proof**: 180+ campuses, 65+ cities, now **selling franchises
  bundling its in-house LMS** — validating multi-branch/franchise features as real demand.

Sources: https://proctur.com/ · https://www.teachmint.com/ · https://maqsad.io/ ·
https://kips.edu.pk/partners-with-us/ · https://step.pgc.edu/course/nmdcat/

### 1.3 Global benchmarks (the bar)

- **PowerSchool**: NA K-12 SIS leader; Bain took private ($5.6B, 2024); **Dec 2024 breach of
  ~60M student records, ransom paid, districts re-extorted in 2025** — trust damage is opening
  switching conversations and is the strongest security-as-sales narrative available.
  https://techcrunch.com/2025/01/08/edtech-giant-powerschool-says-hackers-accessed-personal-data-of-students-and-teachers/
- **Fedena** (open-core, cloud from ~INR 36k/yr), **Classe365** (modular, <$5/student/mo at
  1,000+), **OpenEduCat** (Odoo-based OSS), **Gibbon/openSIS** (free OSS). Feature depth to
  match; pricing far above PK willingness-to-pay — imitate features, not price architecture.

### 1.4 Feature synthesis

- **Table stakes (PK 2026)**: SIS, attendance (incl. biometric), timetable, exams/result cards,
  fee vouchers, SMS/app parent alerts, payroll.
- **Fast-emerging table stakes**: WhatsApp-native comms; JazzCash/EasyPaisa integration; Urdu
  support; multi-branch consolidation.
- **Open differentiators**: IBCC-2026 dual-format result cards; coaching test-series depth
  (item banks, OMR, rank analytics); fee-recovery automation with measurable ROI; offline
  tolerance; trustworthy support (the eSkooly gap); white-label academy apps.
- **Pricing norms (verified public)**: PKR 2–7/student/mo budget floor → PKR 30–50 (EduSuite);
  flat PKR 1,500–25,000/mo bands; freemium hooks normal; **sub-PKR 15k/mo is the psychological
  ceiling for small institutes**.

---

## 2. Full functional scope (verified) — and where segments diverge

### 2.1 K-12 school module checklist (Pakistan-specific realities)
Admissions/SIS keyed on **B-Form/CNIC + guardian CNIC + sibling links**; attendance with
**biometric integration as table stakes** and WhatsApp absence alerts; period timetable +
substitution register; **gradebook that must print BOTH legacy marks/divisions AND the new IBCC
10-point letter+GPA scheme phased from the 2026 exams (pass mark 33%→40%)**; internal exams +
date sheets + roll-number slips; the deepest module — **fees**: printed bank challans,
1Bill/KuickPay/PayPro rails, sibling discounts, staff-child concessions, waivers, arrears
carry-forward, fine rules, defaulter chasing; library/transport/hostel (checklist presence);
HR/payroll (EOBI, advances); parent comms (SMS + WhatsApp + push, bilingual); **certificates
with legal weight** (School Leaving Certificate, Character Certificate — serial registers,
attested downstream); **provincial regulator reporting** (Punjab PEPRIS e-licensing, ICT PEIRA
— incl. fee-cap and 10% freeship rules, KP PSRA; annual EMIS census returns). *Flag: exact
Sindh (DPI) export formats didn't surface — build "regulator-ready reports", not portal APIs.*

Sources: https://ibcc.edu.pk/faqs/new-grading-system-of-ssc-hssc-faqs/ ·
https://pepris.pesrp.edu.pk/ · https://peira.gov.pk/ · https://psra.gkp.pk/ ·
https://emis.gob.pk/ · https://kuickpay.com/education/

### 2.2 Coaching-center module checklist
**Lead funnel is life**: walk-ins, calls, **Meta ads → Click-to-WhatsApp** (the dominant PK
acquisition path), counselor follow-ups, demo-class scheduling, conversion tracking. Rolling
**batches** (own start dates, overlapping shifts, mid-batch joins, transfers). **Test series as
the product core**: 10–15k-question item banks, topical + full-length MDCAT/ECAT-pattern papers,
weekly mocks, **OMR as a genuine on-campus workflow** (printed bubble sheets; phone-camera OMR
grading tools now target academies). Performance analytics parents pay for (batch/national
rank, topic heatmaps, score predictors). Fees by **installment-per-batch** + scholarships.
**Teacher revenue-share** (per-batch % of collections or per-lecture rates) — *flagged
assumption: no published split benchmarks exist; validate with owners.* **Multi-branch/franchise**
(branch P&L, central item bank, royalty reporting — validated by KIPS). Hybrid content
(live/recorded lectures, notes, doubt chat) is now baseline.

Sources: https://proctur.com/blog/coaching-software/ · https://omrgrader.com/ ·
https://maqsad.io/app/mdcat · https://nearpeer.org/

### 2.3 The divergences one design must respect
1. **Calendar**: academic year+terms vs rolling batches — deepest schema divergence.
2. **Assessment**: board-format gradebook/result cards vs MCQ item-bank + OMR + percentile
   analytics — almost zero data-model overlap.
3. **Scheduling**: rigid period timetable + substitution vs shift/slot scheduling across branches.
4. **Money**: monthly challan + arrears + concession engine vs installments + revenue-share +
   franchise royalties.
5. **Funnel**: once-a-year admissions vs always-on lead pipeline with ad attribution.
6. **Parent surface**: diary/attendance/fees vs performance analytics; coaching students are
   often the primary users, not parents.
7. **Compliance**: schools carry registration/certificates/B-Form duties; academies carry
   almost none.
8. **Shared core** (build once): org/branches, people, attendance, comms, payments, HR-lite.

### 2.4 Exam-rule verification verdicts (for the compliance engine)
- MDCAT 2026: date **Sun 16 Aug 2026** ✔; aggregate **10/40/50** ✔; **180 MCQs, no negative
  marking** ✔; **65% HSSC floor** ✔; **JRC for minors** ✔; **domicile rule + Sindh→Islamabad
  exemption** ✔. **80% SSC floor: secondary-source only — implement as configurable rule.**
  Duration 3 vs 3.5 hrs: confirm on pmdc.pk. (https://pmdc.pk/ · https://maqsad.io/mdcat-2026-date)
- ECAT/UET: 100Q/400 marks, +4 ✔; **negative marking conflicted across sources — configurable**;
  aggregate **17/50/33** ✔; "Part-I-only" unverified — soften. (https://maqsad.io/uet-aggregate-calculator)
- NCP 9–12 rollout timeline ✔ (https://www.dawn.com/news/1759911).

### 2.5 Buyers, churn, devices
- **The owner is the buyer**; switch triggers: fee-recovery pain, parent-comms pressure,
  multi-campus consolidation, and the 2026 grading change breaking legacy result cards.
- **Churn drivers** (documented for the region): failed onboarding/data migration, teacher
  data-entry resistance, parallel paper culture, feature bloat vs the 3–4 modules actually
  used, cost. Retention = daily-use fee module + parent-app stickiness + Urdu WhatsApp support.
- **Devices**: Android ≈ **91.9%** of mobile OS (Statcounter Jun 2026); smartphone usage ~72%
  but **2G-device share rose to ~52% in 2025** (affordability regression); internet penetration
  ~45.6%. → Android-first PWA, low-bandwidth budgets, **SMS fallback non-negotiable**.
  (https://gs.statcounter.com/os-market-share/mobile/pakistan · https://datareportal.com/reports/digital-2026-pakistan)

---

## 3. Payments & fee collection (verified)

- **Macro (SBP FY25)**: 9.1B retail transactions; digital = 88% of retail volume (92% by
  Q2 FY26); Raast 1,276M txns/PKR 29.6T; POS ~196K terminals; e-commerce 93% account/wallet-
  based — **cards are marginal; wallets/accounts dominate**.
  (https://www.sbp.org.pk/PS/PDF/Annual-Payment-Systems-Review-FY25.pdf)
- **No published school-fee payment-mix dataset exists** (flagged). Practice: counter cash
  still dominant in small schools; **1Bill challans payable in every bank/wallet app + OTC**;
  wallets growing; KuickPay claims 2,000+ education billers.
- **Integration reality**: JazzCash & Easypaisa have real self-serve sandboxes (fees
  negotiated, docs dated but workable) — v1-realistic. **1Bill: schools become sub-billers via
  aggregators (KuickPay/PayPro/EasyFee)** — one integration covers every bank; **the
  highest-leverage v1 rail**. **Raast has no public non-FI API** — reach it via acquiring banks
  (Alfalah 0% MDR) or gateways. **Stripe still absent for PK entities**; local gateways:
  **Safepay (2.9%+Rs30, published)**, PayFast, XPay/PostEx, PayPro. Bank host-to-host (HBL
  Connect) is RM-driven — later phase.
  (https://sandbox.jazzcash.com.pk/SandboxDocumentation/index.html ·
  https://easypay.easypaisa.com.pk/ · https://1link.net.pk/news-room/addition-of-new-sub-billers-on-1link-bill-payment-service-via-kuickpay/ ·
  https://getsafepay.pk/pricing)
- **Merchant-of-record is legally closed off**: SBP PSO/PSP rules (PEFTA 2007; PKR 200M minimum
  capital; licensees cannot hold customer funds) mean an unlicensed SaaS **cannot pool parents'
  money**. The compliant pattern — used by incumbents — is **facilitation**: each school is a
  merchant/sub-biller; funds settle to the school's own account; the SaaS does vouchers,
  webhooks, reconciliation. (https://www.sbp.org.pk/psd/2014/C3-Annex.pdf)
- **Raast subsidy**: PSP&OD Circular 03/2025 — PKR 3.5B, 1 Sep 2025 – 30 Jun 2026 (now ended),
  0.25% cap on merchant servicing charges; Alfalah markets 0% MDR Raast QR, T+1.
  (https://www.sbp.org.pk/psd/2025/c3.htm · https://www.bankalfalah.com/business-banking/retail-payment-solution/raast-p2m-qr/)
- **FBR e-invoicing (SRO 709(I)/2025)**: sales-tax-registered businesses must transmit invoices
  in real time via licensed integrators/PRAL; the SaaS's own billing should be
  integration-ready; a sellable compliance feature for registered clients.
  (https://assets.kpmg.com/content/dam/kpmg/pk/pdf/2025/04/A-Brief-on-Integration-Deadlines.pdf)
- Finance Act 2026: §236Y advance tax on intl card transactions **5%→0.5%** (1 Jul 2026) ✔.
  DCB crisis: real; Google carrier billing ended 1 Dec 2022 (Apple part uncorroborated).
  **AssanPay**: real company; **no SBP license verifiable in its own name — flagged.**

---

## 4. Communications (verified)

- **WhatsApp Business Platform**: per-message billing since **1 Jul 2025**; +92 rates
  ≈ **$0.0100 utility/auth (~PKR 2.8)**, **$0.0473 marketing (~PKR 13.2)**; service replies
  free in the 24-h window **until 1 Oct 2026**, when service + in-window utility become
  chargeable; **Meta Business Agent token billing ~$2/1M tokens from 1 Aug 2026**; CTWA 72-h
  free entry point real. BSPs: 360dialog cheapest at scale ($49/mo + ~$0.005/msg); local BSPs
  (e.g. WeTarseel ~PKR 14k/mo) bundle UI and PKR billing. Ban pitfalls: no opt-in, mis-
  categorized templates, volume spikes, high block rates.
  (https://developers.facebook.com/docs/whatsapp/pricing/updates-to-pricing/ ·
  https://wetarseel.ai/whatsapp-api-pricing-for-pakistan-2026/ ·
  https://www.storyboard18.com/digital/meta-revamps-whatsapp-business-pricing-with-token-based-ai-model-restores-service-message-charges-102954.htm)
- **SMS**: branded/masked ≈ **PKR 3.8–4.0/msg** at volume + mask registration (NTN, LOA;
  2–4 weeks; annual renewal). ~30–40% dearer than WhatsApp utility and content-poor — but the
  required fallback for the 2G half of the parent base. (https://sendpk.com/pricing_pakistan.php)
- **Email**: weak parent channel in PK; tertiary. **Push/in-app**: free, non-critical notices.
- **Planning rate**: ≈ PKR 3/utility message; ≈ PKR 13/marketing message; budget the Oct 2026
  change into unit economics from day one.

---

## 5. SEO / GEO / AEO (verified, hype separated)

- **Landscape**: ~68% of Google searches end zero-click (~83% with AI Overviews); AI referrals
  ≈ ~1% of traffic but convert ~4.4× better; ChatGPT drives 62–78% of AI referrals; **Google
  still ≈ 97% of PK search** — classic SEO is mandatory, GEO is the high-intent minority.
  (https://searchengineland.com/google-zero-click-searches-2026-study-479717 ·
  https://gs.statcounter.com/search-engine-market-share/all/pakistan)
- **What actually earns AI citations**: **third-party mentions** — ChatGPT cites a vendor's own
  site only ~12% of the time; ~82% of citations are independent blogs/listicles; branded
  mentions correlate with AI visibility 3× more than backlinks. Cited-page format: lists,
  current-year titles, comparison tables, FAQs. Reddit is the #1 cited domain globally but PK
  buyers aren't there — **Quora, LinkedIn, YouTube are the crawlable PK-relevant surfaces**;
  Facebook groups (the real PK watering hole) are un-crawlable, so they're a sales channel,
  not a GEO channel. (https://derivatex.agency/report/b2b-saas-ai-citation-study/ ·
  https://www.semrush.com/news/463141-semrush-releases-expanded-2026-ai-visibility-index-analyzing-126-million-ai-search-prompts/)
- **Hype to skip**: **llms.txt** (no engine honors it; Google said no), schema-for-LLMs
  (Ahrefs causal study: no citation uplift — keep schema for Google surfaces only).
  (https://ahrefs.com/blog/schema-ai-citations/ · https://ai.aeo.press/the-state-of-llms-txt-in-2026)
- **Niche playbook**: winnable PK SERPs ("school management software Pakistan" ranks thin
  pages); city-level programmatic pages; own comparison listicle; **free tools as magnets**
  (challan/fee-voucher generators, MDCAT aggregate calculators, date-sheet makers — seasonal
  spikes underexploited); English-primary with Urdu/Roman-Urdu FAQ blocks; GBP for trust;
  YouTube Urdu demos; PK-relevant directories (SoftwareSuggest, SaaSworthy).
- **Measurement**: GA4 AI-referrer regex + GSC branded-search lift + a weekly 20–30-prompt
  manual citation panel across ChatGPT/Gemini/Perplexity/AI Overviews (near-free and legitimate);
  paid tools exist (Semrush AI Toolkit ~$99/mo) when budget allows.
- **Split**: ~70% classic PK-localized SEO + Facebook/WhatsApp presence; ~30% GEO (third-party
  mentions, directories, Quora/LinkedIn, FAQ-rich fresh pages).

---

## 6. Data protection & child safety (verified)

- **In force in Pakistan today**: **no general data-protection law**. PDPB (May 2023 draft)
  still unpassed as of Jul 2026; NCPDP does not exist. Operative: **PECA 2016 + 2025 amendments**
  (criminal offences around unauthorized access; NCCIA; new §26-A), **CERT Rules 2023**
  (72-hour reporting currently targeting CII/public sector; voluntary for private), **FBR
  e-invoicing** (if sales-tax registered), SBP/PTA sector rules, and contract law.
  (https://iclg.com/practice-areas/data-protection-laws-and-regulations/pakistan ·
  https://rsilpak.org/2025/2025-amendments-to-the-prevention-of-electronic-crimes-act-2016-an-introduction/)
- **Coming (build to it now)**: PDPB duties — registration, consent, 72-h breach notice to the
  Commission, **Sec. 14 children's provisions** (minors = under 18; parental consent; **ban on
  tracking, behavioural monitoring, targeted ads at children**), and **localization** of
  critical/sensitive data. Hedge: host with a rapid-migration path to in-country.
  (https://digitalrightsfoundation.pk/wp-content/uploads/2023/07/Legal-Analysis-Statement-on-PDPB-July-2023.pdf)
- **International baselines adopted as the product bar**: COPPA as amended (effective
  23 Jun 2025; full compliance 22 Apr 2026 — verifiable parental consent, separate consent for
  third-party disclosure, written security program, published retention/deletion policy);
  GDPR Art. 8 / ICO Children's Code (high-privacy defaults, minimization, no nudging, DPIA).
  (https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule ·
  https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/)
- **Breach lessons (misconfiguration, not sophistication)**: PowerSchool (60M, ransom,
  re-extortion), Unacademy (22M accounts), Byju's (open Kafka; loan documents), WhiteHat Jr
  (third-party vendor leak). → closed-by-default infra, config audits, sub-processor diligence.
- **AI + minors**: **Gemini free tier trains on inputs with human review** ("do not submit
  sensitive/personal information" — Google's own terms); Grok's $150/mo credits require
  **permanent data-sharing opt-in** (and PK eligibility unverified). → **Paid-tier-only with
  DPA for anything touching student data; PII-stripping; per-school AI opt-in; sub-processor
  disclosure.** (https://ai.google.dev/gemini-api/terms · https://x.ai/legal/privacy-policy)
- **Expansion costs**: India DPDP 2023 + Rules (Nov 2025) — under-18 verifiable parental
  consent, tracking/ads ban, ~18-month phase-in; KSA PDPL enforced (SDAIA registration for
  children's data); UAE PDPL enforced from 2025. Meaningful compliance lift — plan, don't
  improvise. (https://www.dpdpa.com/dpdparules/rule10.html)

---

## 7. AI free-tier reality (verified)

- **Gemini API**: free tier exists but **Google no longer publishes fixed quota tables** —
  limits are dynamic per project (429 RESOURCE_EXHAUSTED on exhaustion; resets midnight PT;
  per-project not per-key). Free-eligible (mid-2026): **Gemini 3.5 Flash, 3.1 Flash-Lite,
  3 Flash Preview, 2.5 family, Gemini Embedding**; Pro-class and image/video models are paid.
  **Pakistan is on the supported-regions list.** Paid pricing (per 1M tokens): 3.5 Flash
  $1.50/$9.00; **3.1 Flash-Lite $0.25/$1.50**; 2.5 Flash-Lite $0.10/$0.40 — the upgrade path is
  a billing flip, no code change. (https://ai.google.dev/gemini-api/docs/rate-limits ·
  https://ai.google.dev/gemini-api/docs/pricing · https://ai.google.dev/gemini-api/docs/available-regions)
- **Grok/xAI**: **no standing free tier**; $150/mo credits require ≥$5 spend + permanent
  data-sharing (region-gated, PK unverified). Models: grok-4.5 $2/$6, grok-4.3 $1.25/$2.50.
  **Verdict: paid fallback only; data-sharing program is a misfit for minors' data.**
  (https://docs.x.ai/docs/models)
- **Fallback free tiers**: **Groq** (real free tier, e.g. llama-3.3-70b 30 RPM/1K RPD; Whisper
  STT), **Cerebras** (~1M free tokens/day), Mistral (free tier with training consent),
  OpenRouter `:free` models (experimentation only). (https://console.groq.com/docs/rate-limits ·
  https://inference-docs.cerebras.ai/support/rate-limits)
- **Feature-fit**: MCQ/paper generation (3.5 Flash, batchable); short-answer grading assist
  (Flash-Lite volume + Flash escalation, overnight queues); report-card comments (Flash-Lite
  nightly batch); bilingual parent-comms drafting (3.5 Flash); RAG doubt chatbot (Embedding
  free + Flash-Lite; **first feature to need paid Tier 1** — interactive RPM is the binding
  constraint; Groq/Cerebras as burst overflow); **document OCR (B-Forms/mark sheets): paid tier
  from day one** — government IDs of minors must never hit a training-eligible tier.
- **Architecture constraints**: no SLAs; read limits at runtime, never hard-code; 429-first
  design (backoff + queues + daily budgeter keyed to midnight-PT); batch-by-default, real-time
  only where UX demands; fallback chain Gemini → Groq/Cerebras → cached/deferred.
- **Urdu models**: **Qalb** (arXiv 2601.08141) and **Alif** are real open-weight Urdu LLMs;
  Roman-Urdu→Urdu transliteration at **97.44 char-BLEU** (arXiv 2503.21530) is real — a
  credible future self-host path for Urdu-heavy features, not a v1 dependency.

---

## 8. Residual unknowns (explicitly open)

1. School-fee **payment-mix data** — no published dataset; validate with design partners.
2. **Teacher revenue-share norms** in academies — no published benchmarks; validate.
3. **MDCAT 80% SSC floor**, **exam duration**, **ECAT negative marking & Part-I rule** — verify
   against pmdc.pk / admission.uet.edu.pk each cycle; keep as configurable rules.
4. **Sindh regulator export formats** — obtain from a design-partner school.
5. Exact **Gemini free-tier quotas** — dynamic; read per-project at runtime.
6. **KuickPay/PayPro per-transaction fees** — unpublished; obtain in commercial discussion.
7. **AssanPay licensing** — unverified; do not integrate without seeing the SBP license.
8. PK-specific **Urdu search volume** — no reliable data; treat Urdu content as an experiment.
