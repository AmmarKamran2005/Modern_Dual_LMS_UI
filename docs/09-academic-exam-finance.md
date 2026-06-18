# 09 · Academic Management · Examination System · Accounting & Finance

Covers **Spec Parts 8, 9, 10**.

---

# PART 8 — Academic Management (Timetable Engine)

## 8a. Timetable Engine
**Screens:** Configuration · Builder · Class view · Teacher view · Room view · Clash console · Publish.

- **Configuration:** working days, periods/day, period duration, breaks, shift definitions (school)
  / batch slots (coaching), period labels.
- **Builder (drag-and-drop grid):** rows = periods, columns = days. Drag a **Subject+Teacher** block
  into a cell; system validates in real time. Multi-section tabs; copy day/week; templates.
- **Components:** timetable grid, draggable lesson blocks, teacher/room pickers, clash badges,
  workload meter (periods per teacher), legend, print/export, publish button.

## 8b. Clash Detection (real-time engine)
Validates on every placement; blocks or warns on:
- **Teacher clash** — same teacher, two places, same slot.
- **Room clash** — same room double-booked.
- **Section clash** — section already has a class that slot.
- **Workload breach** — teacher exceeds max periods/day or weekly cap.
- **Availability breach** — teacher marked unavailable / on leave.
**Clash console:** list of all conflicts with one-click "resolve/suggest alternative".

## 8c. Room Allocation
Rooms/labs registry (capacity, type, campus). Allocate rooms to periods; capacity vs section size
check; lab/special-room constraints; utilization report.

## 8d. Teacher Allocation
Assign teachers to subjects×sections; balance workload (auto-suggest based on availability +
subject expertise + caps); see per-teacher load heatmap; AI suggests optimal allocation.

## 8e. Substitute Teacher System
**Screens:** Today's absences · Substitute finder · Substitution log.
- **Flow:** teacher marked absent/on-leave → engine lists their periods today → **suggests free,
  qualified substitutes** (available that slot, same subject) → assign → notify substitute +
  affected sections (WhatsApp) → logged → reflected in teacher timetable for the day.

**Screen hierarchy:** Academics → Timetable → {Config · Builder · Views · Clash console} ·
Allocation → {Teacher · Room} · Substitutions → {Today · Finder · Log}.

---

# PART 9 — Examination System (enterprise-grade)

## 9a. Exam types (one engine, configurable)
MCQ Tests · Subjective/Theory exams · Online exams · OMR exams · Grand Tests · Weekly Tests ·
Monthly Tests · Mock Entry Tests (MDCAT/ECAT). Each = an **Exam** with a type + ruleset.

## 9b. Screens
1. **Exam Calendar / Scheduler** — list & calendar of exams; create exam; datesheet generator
   (per class/batch, clash-free).
2. **Exam Builder** — title, type, class/batch/subject, total marks, duration, date/time, sections,
   marking scheme (incl. negative marking), syllabus/topics, **question source** (manual / Question
   Bank / AI paper generator), randomization rules, instructions.
3. **Question Paper Generator** — pull from Question Bank by topic/difficulty/marks blueprint; or
   **AI generate**; preview, edit, lock; export print version + answer key.
4. **Online Exam Runtime (student)** — instructions → timer → question navigator → palette
   (answered/marked/unanswered) → auto-save → submit; resume on disconnect; full-screen lock.
5. **OMR Console** — sheet template, print, scan/upload, exception queue, verify, grade.
6. **Marks Entry (subjective)** — per subject grid, fast keyboard entry, validation vs max,
   moderation/double-marking, lock.
7. **Result Processing** — aggregate across subjects, compute total/%/grade/GPA/position; grace
   marks; result card generation; **publish** with notifications.
8. **Merit Lists & Rankings** — overall + subject-wise + section/branch; top-N; percentile;
   downloadable/printable; publish to portals.
9. **Analytics** — pass %, average, grade distribution, difficulty/discrimination per question,
   topic-wise weakness, student progress over exams.

## 9c. Anti-Cheat Engine (online exams)
- **Question randomization** — per-student question & option shuffling; question pools (each
  student gets a random subset).
- **Tab/focus detection** — log tab switches / window blur; configurable max + auto-warn/auto-submit.
- **Full-screen enforcement** + copy/paste/right-click disabled.
- **Time-boxing** per question/section; one-question-at-a-time mode.
- **Webcam/proctor (optional, premium)** — snapshots, face presence, flag anomalies.
- **IP/device fingerprint**, single active session, attempt limits.
- **Integrity report** per student (violations timeline) for the Exam Coordinator to review.

## 9d. Auto Grading
- MCQ/OMR auto-graded instantly (with negative marking); subjective routed to teachers;
  rubric-based grading; partial credit; instant result option.

## 9e. Screen hierarchy
Exams → {Calendar · Create/Builder · Paper Generator · Question Bank · Online Runtime · OMR Console ·
Marks Entry · Result Processing · Result Cards · Merit Lists · Analytics · Integrity Reports}.

---

# PART 10 — Accounting & Finance

## 10a. Fee Collection
**Screens:** Fee structures/plans · Invoice/Challan generation · Counter collect · Online pay ·
Receipts · Statements.
- **Counter collect:** search student → outstanding → method (cash/JazzCash/Easypaisa/bank/card) →
  amount → print receipt → WhatsApp. **Online:** parent/student portal pay (wallets/cards) with
  auto-reconciliation.

## 10b. Partial Payments & 10c. Installments
- Allow part-payment against an invoice (balance tracked, aging). Installment plans (schedule,
  due dates, auto-reminders, late-fee on overdue installment).

## 10d. Discounts & 10e. Scholarships
- Discount engine (% / flat, reason, approval threshold, validity); scholarship engine (coverage,
  sponsor, criteria, renewal); concession reports; audit of every waiver.

## 10f. Revenue Reports
Collected vs expected, by location/class/batch/plan/method/period; daily counter close-out;
collection % trend; projected vs actual.

## 10g. Expenses
**Screens:** Expense entry · Categories · Vendors · Approvals · Expense reports. Fields: category,
amount, date, location, vendor, attachment, approver. Recurring expenses (rent, utilities).

## 10h. Payroll
Salary structures, monthly runs, allowances/deductions/tax, attendance/leave linkage, loans/
advances, payslips (WhatsApp/email), bank-transfer file, payroll register.

## 10i. Profit & Loss
P&L per location & consolidated: income (fees + other) − expenses − payroll = net; margin %;
period comparison; export.

## 10j. Finance dashboards
- **Accountant dashboard:** Collected vs Expected (today/MTD), Outstanding, Defaulters aging,
  Cash/Bank balance, Expenses MTD, Refunds pending, Payroll due.
- **Owner finance view:** Revenue trend, P&L, location comparison, cash position, expense breakdown
  donut, fee-collection funnel. (Surfaced on Owner Dashboard [06](06-owner-dashboard.md).)

## 10k. Controls & trust
Every transaction immutable + audited; void/refund requires approval; daily reconciliation;
voucher/receipt numbering series per location; role-thresholds on waivers/refunds.

---

*← [08 School Modules](08-school-modules.md) · Continue to → [10 Communication & AI](10-communication-ai.md)*
