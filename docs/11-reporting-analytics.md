# 11 · Reporting & Analytics

Covers **Spec Part 13**.

---

## 11.1 Report platform (shared)
- **Report Hub** (`/app/reports`) — categorized library; each report = filters + visualization +
  table + export (PDF/Excel/CSV) + schedule (email/WhatsApp) + save-as-view.
- **Common controls:** date range, location (branch/campus), mode, class/batch, comparison period,
  group-by, drill-down.
- **Builder (advanced):** pick entity → metrics → dimensions → filters → chart type → save/share.
- **Scheduling:** "Owner's Daily/Weekly Brief", "Accountant month-close", auto-delivered.

## 11.2 Report catalog

### Executive Reports (Owner)
Consolidated revenue, branch/campus comparison, growth, health scores, KPI scorecard, MoM/YoY,
goal vs actual, AI executive summary (narrative).

### Academic Reports
Result analysis (pass %, averages, grade distribution), merit lists, subject/topic performance,
progress over exams, syllabus pacing, top/bottom performers, class/batch comparison.

### Finance Reports
Fee collection (collected vs expected), defaulters aging, daily collection close-out, discounts/
scholarships concession, expenses by category, payroll register, P&L (per location + consolidated),
revenue forecast (AI), method-wise collection.

### Attendance Reports
Daily/monthly attendance %, below-threshold students, absentee trends, batch/class/section
comparison, teacher marking compliance, late-arrival patterns.

### Branch / Campus Reports
Per-location scorecard: revenue, students, collection %, attendance, complaints, staff, health
score, trend; side-by-side comparison.

### Teacher Reports
Workload, attendance reliability, student results, feedback, AI insights, payroll/leave summary.

### Student Reports
360° profile report (attendance + results + fees + behavior + activities), report card, fee
statement, progress report, alumni/withdrawal report.

### Admissions / CRM Reports (Coaching)
Lead funnel, conversion by source/branch/owner, time-to-convert, lost reasons, intake trend, ROI by
lead source.

## 11.3 Visualizations used
Line/area (trends), grouped/stacked bars (comparison), donut/pie (distribution), gauge (collection
%, attendance vs goal), funnel (CRM, fees), heatmap (attendance, performance), tables with
conditional formatting, KPI scorecards, ranked leaderboards, geographic (multi-city branches),
sparklines. (Chart system in [14 Design System](14-design-system.md).)

## 11.4 Dashboards by role (recap)
- **Owner** → Executive [06](06-owner-dashboard.md).
- **Admin** → location operational dashboard.
- **Accountant** → finance dashboard ([09](09-academic-exam-finance.md)).
- **Teacher** → class performance + attendance compliance.
- **Student/Parent** → personal progress dashboards.

## 11.5 Data & performance
Pre-aggregated metrics tables / materialized views refreshed on schedule; Redis cache for hot KPIs;
async generation for heavy exports (job queue) with "ready to download" notification; all reports
tenant + scope filtered.

---

*← [10 Communication & AI](10-communication-ai.md) · Continue to → [12 Database Blueprint](12-database-blueprint.md)*
