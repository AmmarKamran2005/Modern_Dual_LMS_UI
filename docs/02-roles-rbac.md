# 02 · User Roles & RBAC

Covers **Spec Part 4** and output **§3 User Roles**.

---

## 3.1 RBAC model

**Three-axis access control:**
1. **Role** — what kind of user (Owner, Teacher, Accountant…). Roles are **bundles of permissions**.
2. **Scope** — which locations (all / specific branches / specific campuses) and which **mode**
   (Coaching / School / Both).
3. **Permission** — granular action on a resource: `resource.action` (e.g. `fee.collect`,
   `student.create`, `report.revenue.view`).

> Permissions are **additive**; a user's effective permission set = union of their role permissions
> ∩ their scope. Owner bypasses scope. Custom roles can be created by the Owner (role builder).

### Permission grammar
`module.resource.action` → e.g. `coaching.lead.convert`, `school.result.publish`, `finance.invoice.refund`.
Actions: `view · create · edit · delete · approve · export · publish · collect · refund · assign`.

---

## 3.2 Standard roles

| Role | Default Scope | One-line mandate |
|------|---------------|------------------|
| **Owner / Director** | All locations, all modes | Run the business; see everything; decide |
| **Branch/Campus Admin** | One (or few) locations | Run a location end to end |
| **Front Desk Officer / Receptionist** | One location | Convert leads, admit, reception |
| **Accountant** | One/few locations | Fees, expenses, payroll, books |
| **Teacher / Faculty** | Their batches/classes | Teach, attend, test, grade, communicate |
| **Student** | Self | Learn, view schedule/results/fees |
| **Parent / Guardian** | Their children | Monitor child(ren) |

### Recommended additional roles
| Role | Why add it |
|------|-----------|
| **Academic Coordinator** | Owns timetable, syllabus pacing, teacher allocation, substitutions |
| **Exam Coordinator** | Owns exam scheduling, question bank approval, OMR, merit lists, result publishing |
| **HR Manager** | Staff records, leave, payroll inputs, recruitment/CV screening |
| **Librarian** | Book catalog, issue/return, fines (School mode) |
| **Transport In-charge** | Routes, vehicles, drivers, student-route mapping |
| **Hostel Warden** | Rooms, allocation, attendance, mess (School mode) |
| **Marketing / Admissions Manager** | Lead campaigns, CRM pipeline analytics (Coaching mode) |
| **Super Admin (Platform)** | *Internal EduSphere staff* — tenant provisioning, billing, support impersonation (read-only, audited) |

---

## 3.3 Role detail sheets

For each: **Responsibilities · Accessible Modules · Key Permissions · Dashboard Widgets.**

### 1) Owner / Director
- **Responsibilities:** Strategy, finance oversight, branch/campus performance, expansion decisions,
  approvals (large discounts, refunds, payroll), staffing.
- **Modules:** *Everything*, plus **Owner Super Dashboard**, Org Settings, Billing, Role Builder,
  Audit Log, AI Insights.
- **Permissions:** `*` (full), unrestricted scope, can impersonate-view any role within own org.
- **Widgets:** Total Revenue, Branch/Campus Comparison, Student Growth, Fee Collection %,
  Defaulters, Teacher Performance, Exam Results, Branch Health Score, AI Insights feed,
  Cash Position, Expense vs Income. → see [06 Owner Dashboard](06-owner-dashboard.md).

### 2) Branch / Campus Admin
- **Responsibilities:** Daily ops of one location, staff supervision, local enrollment & fees
  health, escalations, local announcements.
- **Modules:** Admissions/Class mgmt, Attendance, Exams (view/coordinate), Finance (location-scoped),
  Comms, Reports (location-scoped), Staff roster.
- **Permissions:** Most `view/create/edit` within their location; **cannot** change org settings,
  cannot approve refunds above a threshold (configurable), cannot see other locations.
- **Widgets:** Today's collections, today's attendance %, new admissions, pending leads,
  open complaints, staff on leave, upcoming exams, defaulter count.

### 3) Front Desk Officer / Receptionist
- **Responsibilities:** Capture inquiries, follow up leads, register/admit students, print
  ID cards/fee vouchers, handle walk-ins, reception log.
- **Modules:** Admissions CRM, Lead/Inquiry, Student Registration, Fee collection (counter),
  ID cards, Announcements (send), Complaint intake.
- **Permissions:** `lead.*`, `student.create/edit`, `fee.collect`, `idcard.print`,
  `complaint.create`; **no** finance reports, **no** payroll, **no** delete.
- **Widgets:** New inquiries today, follow-ups due, walk-in queue, admissions today,
  quick-collect fee, today's counter total.

### 4) Accountant
- **Responsibilities:** Fee collection & reconciliation, discounts/scholarships processing,
  defaulter management, expenses, payroll runs, P&L, vouchers/challans, refunds.
- **Modules:** Full **Finance & Accounting**, Payroll, Fee structures, Reports (finance),
  limited student view.
- **Permissions:** `finance.*`, `payroll.*`, `fee.collect/refund` (within threshold),
  `report.finance.*`, `export`; **no** academic publish, **no** role mgmt.
- **Widgets:** Collected vs Expected (today/month), Outstanding, Defaulters aging,
  Cash/Bank balance, Expenses MTD, Payroll due, Refunds pending approval.

### 5) Teacher / Faculty
- **Responsibilities:** Mark attendance, assign & grade homework/assignments, create/conduct tests,
  enter marks, write report-card remarks, communicate with students/parents, view own timetable.
- **Modules:** My Batches/Classes, Attendance, Homework/Assignments, Tests/Exams (create within
  assigned), Gradebook, Question Bank (contribute), Comms (scoped to their students), My Payslip.
- **Permissions:** `attendance.mark`, `homework.*` (own), `test.create/grade` (own),
  `result.enter` (own subjects), `message.send` (own students); **no** finance, **no** other
  teachers' data.
- **Widgets:** Today's classes, attendance to mark, homework to grade, upcoming tests,
  class performance snapshot, messages, leave balance.

### 6) Student
- **Responsibilities:** Attend, submit homework/assignments, take online tests, track results & fees.
- **Modules:** My Dashboard, Timetable, Attendance (self), Homework/Assignments (submit),
  Tests/Exams (take), Results/Report card, Fees (view/pay), Announcements, Study Planner (AI),
  Certificates/ID.
- **Permissions:** read-only on self + submit/take actions; `fee.pay` (self).
- **Widgets:** Today's schedule, pending homework, upcoming tests, latest result, attendance %,
  fee due, announcements, AI study plan.

### 7) Parent / Guardian
- **Responsibilities:** Monitor child(ren) attendance, results, fees, homework; communicate with
  school; pay fees.
- **Modules:** Child switcher, Attendance, Results/Report card, Fees (view/pay), Homework,
  Announcements, Messages, Meeting/PTM booking.
- **Permissions:** read-only on linked children + `fee.pay`, `message.send` (to staff),
  `meeting.book`.
- **Widgets:** Per-child: attendance %, last result, fee due, today's homework, recent
  announcements, absent/late alerts.

### 8–9) Academic Coordinator / Exam Coordinator
- **Academic Coordinator:** owns Timetable Engine, teacher allocation, room allocation,
  substitutions, syllabus pacing. Permissions: `timetable.*`, `allocation.*`, `substitute.assign`.
- **Exam Coordinator:** owns exam calendar, question-bank approval, OMR config, grading schemes,
  merit lists, result publishing. Permissions: `exam.*`, `questionbank.approve`, `result.publish`.

### 10) HR Manager / Librarian / Transport / Hostel / Marketing
- Scoped to their module; defined in [08 School Modules](08-school-modules.md) and
  [09 Academic/Exam/Finance](09-academic-exam-finance.md).

---

## 3.4 Permission matrix (excerpt)

| Capability | Owner | Br/Camp Admin | Front Desk | Accountant | Teacher | Acad. Coord | Exam Coord | Student | Parent |
|---|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| View Owner Dashboard | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ |
| Org / Billing settings | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Create/Convert Lead | ✅ | ✅ | ✅ | ➖ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Admit / Register student | ✅ | ✅ | ✅ | ➖ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Collect fee (counter) | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | self | child |
| Refund / waive (approve) | ✅ | △ | ❌ | △ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Run payroll | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Mark attendance | ✅ | ✅ | ➖ | ❌ | ✅ | ➖ | ❌ | ❌ | ❌ |
| Build timetable | ✅ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |
| Create/grade test | ✅ | ➖ | ❌ | ❌ | ✅ | ➖ | ✅ | take | ❌ |
| Publish results | ✅ | △ | ❌ | ❌ | ➖ | ❌ | ✅ | ❌ | ❌ |
| Finance reports | ✅ | △(local) | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Send broadcast (WhatsApp) | ✅ | ✅ | △ | ➖ | △(own) | ➖ | ➖ | ❌ | ❌ |
| Manage roles | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |

✅ full · △ limited/threshold/local · ➖ partial/contextual · ❌ none

---

*← [01 Architecture](01-system-architecture.md) · Continue to → [03 Information Architecture](03-information-architecture.md)*
