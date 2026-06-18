# 04 · Marketing Website

Covers **Spec Part 1**. A modern SaaS marketing site (Next.js, static/SSG + ISR for blog/help).
For each page: **Purpose · Sections · CTA · UI Components · Content Blocks.**

Global elements on every page:
- **Top nav:** Logo · Features · Solutions (▾ Coaching / School) · Pricing · Resources (▾ Blog,
  Help) · About · `Login` (ghost) · `Book a Demo` (primary).
- **Footer:** product links, solutions, company, legal, social, language toggle (EN/UR),
  "Made for Pakistan" trust line, contact, newsletter.
- **Sticky CTA bar** on scroll: "Book a Free Demo" / WhatsApp chat bubble.
- **Trust strip:** logos of academies/schools using it, student-count counter, "X branches managed".

---

## Home Page  `/`
- **Purpose:** Convert a multi-branch education business owner in < 30 seconds: "this runs both
  my coaching and my school, across all branches."
- **Sections:**
  1. **Hero** — headline "Run your coaching *and* your school from one screen.", sub-headline,
     dual CTA (`Book a Demo`, `See it live`), product screenshot/animated dashboard mockup,
     trust line ("Trusted by 120+ academies & schools across Pakistan").
  2. **Dual-engine explainer** — two cards side by side: *Coaching/Academy* (Batches, Mock Tests,
     Admissions CRM) and *School/College* (Classes, Result Cards, Transport). "Switch modes in one click."
  3. **Owner value props** — 3–4 outcome tiles: See revenue across branches · Stop fee leakage ·
     AI flags at-risk students · WhatsApp parents automatically.
  4. **Feature highlights** (alternating image/text): Admissions CRM, Fee & Defaulter management,
     Exams/OMR, Communication Hub, AI Insights.
  5. **Owner dashboard showcase** — animated KPI cards + branch comparison chart.
  6. **Localization band** — PKR, Urdu/English, WhatsApp, JazzCash/Easypaisa, fee challans.
  7. **Social proof** — testimonials carousel (owner photos + quotes), case-study stat cards.
  8. **Pricing teaser** — 3 tiers preview → link to /pricing.
  9. **Integrations** — WhatsApp, Easypaisa, JazzCash, SMS, Stripe logos.
  10. **Final CTA band** — "Book a free 20-minute demo" + form/Calendly.
- **CTA:** Primary `Book a Demo`; secondary `Start Free Trial` / `Talk on WhatsApp`.
- **UI Components:** hero with gradient mesh, dual-card, feature rows, stat counters, testimonial
  carousel, pricing cards, logo marquee, sticky CTA, WhatsApp bubble.
- **Content Blocks:** headline, sub-headline, 3 value props, 5 feature blurbs, 3 testimonials,
  3 pricing summaries, FAQ teaser.

## Features Page  `/features`
- **Purpose:** Comprehensive proof of depth for evaluators who scroll.
- **Sections:** Hero ("Everything an education business needs"); **feature category grid**
  (Admissions/CRM · Academics · Attendance · Exams & OMR · Fees & Finance · Communication ·
  HR & Payroll · AI & Analytics · Portals); each category expands to a detail panel with
  sub-features, screenshot, and "who it's for"; comparison vs spreadsheets/legacy; CTA band.
- **CTA:** `Book a Demo`, `Download feature PDF`.
- **UI Components:** filterable feature grid, accordion/tabs, annotated screenshots, comparison table.
- **Content Blocks:** 9 category descriptions, ~60 feature bullets, 1 comparison table.

## Solutions Hub  `/solutions`
- **Purpose:** Route the visitor to the right product story.
- **Sections:** Two large entry cards → **Coaching ERP** and **School/College ERP**; "Run both?"
  banner → unified pitch; by-segment links (MDCAT/ECAT academies, O/A-Level, primary/secondary
  school, college).
- **CTA:** Pick your model → sub-page.

### Coaching ERP Page  `/solutions/coaching`
- **Purpose:** Sell to academy owners (entry-test/exam-prep, evening batches).
- **Sections:** Hero ("Built for academies that run on batches"); **batch-centric workflow**
  (Subject × Teacher × Branch × Shift × Timing); Admissions CRM & lead funnel; Mock/Entry test
  engine + OMR + merit lists; Fee plans, installments, discounts, scholarships; WhatsApp absent/
  fee/result automations; multi-branch owner view; AI dropout/risk prediction; testimonials from
  academy owners; pricing; CTA.
- **CTA:** `Book a Coaching Demo`.
- **Content Blocks:** batch examples (Physics Evening, MDCAT Premium, ECAT Crash), funnel metrics,
  OMR/merit visuals.

### School / College ERP Page  `/solutions/school`
- **Purpose:** Sell to school/college administrations.
- **Sections:** Hero ("One ERP for the whole campus"); class/section/session model; timetable
  engine & clash detection; exams & result cards & grading; transport, library, hostel, discipline;
  parent & student portals; fee collection & vouchers; HR & payroll; multi-campus owner view;
  testimonials; pricing; CTA.
- **CTA:** `Book a School Demo`.

## Pricing Page  `/pricing`
- **Purpose:** Qualify and convert; reduce friction with transparent local pricing.
- **Sections:** Billing toggle (monthly/annual, PKR); **3–4 tiers** (Starter / Growth / Pro /
  Enterprise) with per-student or per-branch pricing; feature comparison matrix; add-ons
  (WhatsApp credits, OMR, extra branches/campuses, AI pack); FAQ (setup fee, data migration,
  training, contract); "Talk to sales" for multi-branch; trust (no lock-in, local support).
- **CTA:** `Start Free Trial`, `Talk to Sales`, `Book a Demo`.
- **UI Components:** pricing cards (highlight recommended), toggle, comparison matrix, FAQ accordion.
- **Content Blocks:** 4 tier descriptions, ~25-row feature matrix, 8 FAQs.

## About Us  `/about`
- **Purpose:** Build trust & credibility (local founders, mission, support promise).
- **Sections:** Mission/story; problem we solve for Pakistani education businesses; team;
  values; traction stats; "local support, local team"; careers link; CTA.
- **CTA:** `Book a Demo`, `Join us`.

## Contact Us  `/contact`
- **Purpose:** Reach sales/support fast.
- **Sections:** Contact form (name, org, role, branches/campuses count, phone, message, interest:
  Coaching/School/Both); WhatsApp/phone/email; office address + map; support hours; SLA note.
- **CTA:** `Send` / `Chat on WhatsApp`.
- **UI Components:** validated form, map embed, channel cards.

## Demo Booking  `/demo`
- **Purpose:** The primary conversion goal — book a guided demo.
- **Sections:** Value recap; **scheduler** (Calendly-style: date/time, timezone); pre-demo
  questionnaire (model, # branches/campuses, # students, current tool, pain points); confirmation
  + WhatsApp/calendar invite; "what to expect" checklist.
- **CTA:** `Confirm Demo`.
- **UI Components:** multi-step booking wizard, calendar picker, confirmation screen.

## Blog  `/blog` · `/blog/[slug]`
- **Purpose:** SEO + thought leadership (education business growth, exam-prep, fee management tips).
- **Sections:** Featured post; category filter (Growth, Academics, Product, Pakistan EdTech);
  card grid; newsletter capture; article page (TOC, author, share, related, CTA banner).
- **CTA:** Subscribe · Book a Demo (in-article).
- **UI Components:** post cards, category chips, reading-progress, share, author box.

## Help Center  `/help` · `/help/[article]`
- **Purpose:** Self-serve support; reduce support load; reassure buyers.
- **Sections:** Search bar; category tiles (Getting Started, Admissions, Fees, Exams, Comms,
  AI, Settings, Billing); popular articles; "still need help?" → WhatsApp/ticket; article page
  (steps, screenshots, related, "was this helpful?").
- **CTA:** `Contact Support`.
- **UI Components:** search-as-you-type, category grid, article layout, feedback widget.

---

### Marketing UI component library (reused)
Hero, Section header, Feature row, Card grid, Pricing card, Comparison matrix, Testimonial
carousel, Logo marquee, Stat counters, FAQ accordion, CTA band, Sticky CTA, WhatsApp bubble,
Newsletter, Footer, Blog card, Help article, Booking wizard, Forms (RHF+Zod).

---

*← [03 IA](03-information-architecture.md) · Continue to → [05 Auth & Onboarding](05-auth-onboarding.md)*
