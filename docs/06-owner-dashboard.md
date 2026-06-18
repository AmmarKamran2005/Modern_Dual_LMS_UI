# 06 · Owner Super Dashboard

Covers **Spec Part 5**. The flagship executive screen. Goal: **time-to-insight < 5 seconds.**

---

## 6.1 Layout

```
┌──────────────────────────────────────────────────────────────────────────┐
│ Good morning, {Owner}.  [All Locations ▾] [This Month ▾] [Coaching|School|All]│
│ 🔔 3 AI insights need attention                          [Export] [Customize]│
├──────────────────────────────────────────────────────────────────────────┤
│  KPI STRIP  (6 cards)                                                       │
│  [Revenue] [Collection%] [Active Students] [New Admissions] [Defaulters] [Attendance%]│
├───────────────────────────────────┬──────────────────────────────────────┤
│  Revenue trend (area, 12 mo)      │  Branch / Campus Health (ranked list) │
│  + target line                    │  health score · revenue · trend      │
├───────────────────────────────────┼──────────────────────────────────────┤
│  Branch/Campus comparison (bars)  │  AI Insights feed (cards)            │
├───────────────────────────────────┼──────────────────────────────────────┤
│  Fee collection funnel / gauge    │  Defaulters (top, aging)             │
├───────────────────────────────────┼──────────────────────────────────────┤
│  Student growth (line)            │  Teacher performance (leaderboard)   │
├───────────────────────────────────┴──────────────────────────────────────┤
│  Exam results overview · Cash position · Expense vs Income                  │
└──────────────────────────────────────────────────────────────────────────┘
```
- **Global controls:** Location filter (All / specific), Date range, Mode filter (Coaching/
  School/All). All widgets react.
- **Customize:** drag-reorder, show/hide, resize widgets; saved per user.
- **Drill-down:** every card/chart click → the underlying report (see [11 Reporting](11-reporting-analytics.md)).

---

## 6.2 KPI cards (top strip)

Each card: big value · delta vs previous period (▲/▼ %, green/red) · sparkline · click → detail.

| KPI | Definition | Detail on click |
|-----|-----------|-----------------|
| **Total Revenue** | Collected fees in range (PKR) | Revenue report by location/plan |
| **Collection %** | Collected ÷ Expected (invoiced) | Fee collection report + defaulters |
| **Active Students** | Currently enrolled (both modes) | Student directory filtered active |
| **New Admissions** | Admitted in range | Admissions/CRM funnel |
| **Defaulters** | Count + amount overdue | Defaulters aging list |
| **Attendance %** | Avg attendance in range | Attendance analytics |

(Owner can swap in: Leads, Conversion %, Expenses, Net Profit, Teacher count.)

---

## 6.3 Widget-by-widget spec

### A. Revenue Trend
- **Chart:** Area/line, monthly (last 12 mo), **target line** overlay, stacked by mode (Coaching
  vs School) toggle. Tooltip: collected, expected, target. Annotations for sessions/intakes.

### B. Branch / Campus Health Score  *(signature widget)*
- **Composite 0–100 score per location** = weighted blend of: collection % (30), attendance %
  (20), student growth (15), retention/churn (15), teacher performance (10), complaint resolution (10).
- **UI:** ranked list with colored score chip (red/amber/green), mini trend, revenue, student count;
  click → location deep-dive. Owner can re-weight factors.

### C. Branch / Campus Comparison
- **Chart:** grouped/horizontal bars comparing locations on a selectable metric (revenue /
  students / collection % / attendance). Sort + highlight best/worst.

### D. Student Growth
- **Chart:** line of total active students over time + new vs churned bars; by mode/location.
  Net growth & retention % callouts.

### E. Fee Collection
- **Gauge + funnel:** Expected → Invoiced → Collected → Outstanding; collection % gauge vs goal;
  this-month vs last; "₨ X still to collect".

### F. Defaulters
- **Table widget:** top defaulters by amount, **aging buckets** (0–15 / 16–30 / 31–60 / 60+ days),
  location, quick action: `Send WhatsApp reminder` / `View`. Total overdue headline.

### G. Attendance Analytics
- **Heatmap/line:** attendance % by day; lowest-attendance batches/classes flagged; absentee trend.

### H. Teacher Performance
- **Leaderboard:** teacher · avg student result · attendance reliability (their classes' attendance
  marking on time) · feedback score · workload. Click → teacher report. (Inputs from AI Teacher Insights.)

### I. Exam Results Overview
- **Charts:** pass % by exam/class/batch, average score trend, top performers, grade distribution
  donut, merit-list shortcut.

### J. AI Insights Feed  *(signature)*
- **Card stream** of natural-language insights from the AI layer, each with severity + action:
  - "⚠️ DHA Branch fee collection dropped 18% vs last month — 23 students overdue."
  - "📉 42 students flagged at-risk of dropout this week (attendance + result decline)."
  - "💡 Evening MDCAT batch is 95% full — consider opening a second batch."
  - "🔮 Forecast: next-month revenue ₨ 4.2M (±6%), up 8%."
  Each card → `View details` / `Take action` (e.g. open defaulters, message students).

### K. Financial position (bottom band)
- **Cash/Bank position**, **Expense vs Income** bar, **Net Profit** trend, **Payroll due** —
  pulled from [09 Finance](09-academic-exam-finance.md).

---

## 6.4 Behaviors
- **Real-time-ish:** KPI strip refreshes on interval / WebSocket; "as of HH:MM" stamp.
- **Performance:** KPIs precomputed & cached (Redis) nightly + incremental; heavy charts lazy-load.
- **Export:** whole dashboard → PDF/scheduled email ("Owner's Daily Brief" via WhatsApp/email).
- **Empty/low-data states:** show setup checklist + sample data toggle for new orgs.
- **Mobile:** KPI strip → vertical cards; charts → swipeable; AI feed prioritized.

---

*← [05 Auth & Onboarding](05-auth-onboarding.md) · Continue to → [07 Coaching Modules](07-coaching-modules.md)*
