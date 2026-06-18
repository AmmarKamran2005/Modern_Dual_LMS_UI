# 14 · Design System

Covers **Spec Part 16**. Style: **Modern SaaS · Enterprise-grade · Clean · Minimal · Premium.**
Inspiration: Stripe, Linear, Notion, Slack, HubSpot, ClickUp, Monday.com.
Implementation: **Tailwind + shadcn/ui (Radix)**, design tokens as CSS variables, light + dark.

---

## 16.1 Design principles
Clarity over decoration · generous whitespace · strong hierarchy · one primary action per view ·
fast & keyboard-friendly · accessible (WCAG AA) · bilingual EN/UR + RTL mirroring · consistent
density for data-heavy screens.

## 16.2 Color palette (tokens)
**Brand & semantic (light):**
| Token | Value (suggested) | Use |
|-------|-------------------|-----|
| `--primary` | Indigo 600 `#4F46E5` | primary actions, active nav |
| `--primary-fg` | white | text on primary |
| `--accent` | Violet 500 | highlights, AI features |
| `--success` | Emerald 600 | paid, present, positive delta |
| `--warning` | Amber 500 | overdue soon, late |
| `--danger` | Rose 600 | defaulter, absent, errors |
| `--info` | Sky 500 | informational |
| `--bg` | `#F8FAFC` | app background |
| `--surface` | `#FFFFFF` | cards/tables |
| `--border` | `#E2E8F0` | dividers |
| `--text` | `#0F172A` | primary text |
| `--text-muted` | `#64748B` | secondary text |
**Dark mode:** invert bg `#0B1120`/surface `#111827`/text `#E2E8F0`; same semantic hues, adjusted
luminance. **Mode tinting:** subtle accent shift for Coaching (indigo) vs School (teal) so users
always know the active mode. **Charts:** 8-color categorical ramp + sequential ramps for heatmaps.

## 16.3 Typography
- **Font:** Inter (UI, Latin) + Noto Nastaliq Urdu / Noto Sans Arabic (Urdu). Tabular numerals for
  finance.
- **Scale:** Display 32/40 · H1 24/32 · H2 20/28 · H3 16/24 · Body 14/20 · Small 13/18 · Caption 12/16.
- **Weights:** 400 body, 500 labels, 600 headings/KPIs. Numbers in KPI cards 28–32 semibold.

## 16.4 Spacing, radius, elevation
- **Spacing scale:** 4 · 8 · 12 · 16 · 24 · 32 · 48 (Tailwind 1–12). 8px base grid.
- **Radius:** sm 6 · md 8 (cards/inputs) · lg 12 (modals) · full (avatars/pills).
- **Shadow:** subtle — `xs` hover, `sm` cards, `md` dropdowns, `lg` modals/drawers. Avoid heavy shadows.

## 16.5 Component library (specs)
- **Buttons:** primary / secondary / ghost / destructive / icon; sizes sm-md-lg; loading & disabled
  states; left/right icons.
- **Cards:** header (title + action) · body · footer; KPI card variant (value, delta, sparkline).
- **Tables (data grid):** sticky header, sortable columns, column chooser, density toggle, row
  selection, bulk action bar, inline status badges, row actions menu, pagination/infinite, sticky
  first column, empty/loading/error states, responsive → cards on mobile.
- **Forms:** label + input + helper + error; field groups; stepper; inline + summary validation;
  searchable selects/combobox; date & time pickers; file upload (drag); phone (PK mask); currency
  (PKR) input; toggle/checkbox/radio; autosave indicator.
- **Modals:** sm/md/lg; header/body/footer; confirm-destructive variant; focus trap.
- **Drawers:** right-side context (quick view/edit); resizable; stacked drawers.
- **Navigation:** topbar (mode switcher, search, location, notifications, profile); collapsible
  sidebar with groups, active state, badges; breadcrumbs; tabs; command palette (⌘K).
- **Badges/Chips:** status (paid/partial/overdue, present/absent, active/inactive), counts, filters
  (removable), tags.
- **Feedback:** toasts, inline alerts, progress, skeleton loaders, empty states, confirmation dialogs.
- **Charts:** line/area, bar (grouped/stacked), donut/pie, gauge, funnel, heatmap, sparkline,
  KPI scorecard, leaderboard, geo — consistent legend, tooltip, axis, color tokens, loading/empty.
- **Avatars & media:** user avatar (initials fallback), student photo, logo upload/crop.
- **Calendars:** month/week/day; timetable grid; event calendar; date-range picker.
- **Domain components:** Attendance roll-call grid, Fee collect panel, Kanban pipeline, Timetable
  builder, OMR exception viewer, Result-card preview, Audience builder, Automation rule canvas,
  AI insight card, Health-score chip.

## 16.6 Iconography & illustration
Lucide icon set (consistent stroke). Light, on-brand spot illustrations for empty states/onboarding.

## 16.7 Motion
Purposeful, fast (150–250ms): drawer/modal slide+fade, list reorder, toast, skeleton→content,
number count-up on KPIs. Respect `prefers-reduced-motion`.

## 16.8 Accessibility & responsiveness
WCAG AA contrast, focus rings, keyboard nav, ARIA on Radix primitives, screen-reader labels.
Breakpoints: mobile (portals, attendance, collect), tablet, desktop (dashboards/tables). RTL full
support for Urdu (mirrored layout, logical properties).

## 16.9 Tokenization / theming
All values as CSS variables → per-tenant **white-label** (logo + primary color + optional font).
Three-layer tokens: primitive (palette) → semantic (`--bg`,`--danger`) → component
(`--btn-primary-bg`). Themeable, future sub-brand support.

---

*← [13 API Blueprint](13-api-blueprint.md) · Continue to → [15 Roadmap & UX](15-roadmap-ux.md)*
