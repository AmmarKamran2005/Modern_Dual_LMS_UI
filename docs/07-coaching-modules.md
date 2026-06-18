# 07 · Coaching / Academy Management Modules

Covers **Spec Part 6**. Core unit = **Batch** (Subject × Teacher × Branch × Shift × Days × Timing).
For each module: **Pages · Tables · Forms · Filters · Actions · User Flow.**

---

## 7.1 Admissions CRM (Leads · Inquiries · Pipeline)

**Pages:** Pipeline (Kanban) · Leads list · Lead detail · Inquiry intake · Conversion · CRM analytics.

- **Inquiry intake form:** name, phone (PK format), parent/guardian, interested subject/program
  (MDCAT/ECAT/subject), source (Walk-in/Facebook/Referral/WhatsApp/Insta), branch, preferred shift,
  notes, follow-up date, assigned-to.
- **Pipeline (Kanban):** stages **New → Contacted → Visited → Demo Class → Negotiation → Won/Lost**.
  Drag cards between stages; card shows name, program, owner, next follow-up, "days in stage".
- **Lead detail:** profile · activity timeline (calls/WhatsApp/notes) · follow-up scheduler ·
  documents · convert button.
- **Leads table columns:** Name · Phone · Program · Source · Stage · Owner · Next follow-up · Score · Created.
- **Filters:** stage, source, branch, owner, date range, program, "follow-up due today", lost-reason.
- **Actions:** add lead, log call, send WhatsApp/SMS, schedule follow-up, assign, mark won → convert
  to student, mark lost (reason), bulk import, bulk message.
- **User flow:** Inquiry captured → assigned → follow-ups → demo class → **Convert** (prefills
  registration) → enrolled in batch → fee invoice generated.
- **CRM analytics:** funnel, conversion % by source/branch/owner, avg time-to-convert, lost reasons.
- **AI:** lead scoring (likelihood to convert), best-time-to-call suggestion.

## 7.2 Lead & Inquiry Management
(Sub-views of CRM above.) **Inquiry register** (front-desk quick-add, walk-in queue), **follow-up
board** ("due today / overdue / upcoming"), **duplicate detection** by phone.

## 7.3 Student Registration
**Pages:** New registration wizard · Student directory · Student profile.
- **Registration wizard (steps):** 1) Personal (name, CNIC/B-Form, DOB, gender, photo, address)
  2) Guardian/parent (name, phone, CNIC, relation, link parent portal) 3) Academic (previous
  school, target exam) 4) Enrollment (branch, batch(es), start date) 5) Fee plan (plan, discount,
  installments) 6) Documents 7) Review → create → **auto-generate roll #, ID card, fee invoice,
  welcome WhatsApp**.
- **Directory table:** Roll# · Name · Photo · Batch(es) · Branch · Status · Fee status · Phone · Actions.
- **Filters:** branch, batch, status (active/inactive/alumni), fee status, gender, enrollment date.
- **Profile tabs:** Overview · Enrollments · Attendance · Tests/Results · Fees · Documents ·
  Communication · Complaints · Timeline.
- **Actions:** edit, transfer batch/branch, freeze/withdraw, print ID, send message, add note.

## 7.4 Batch Management  *(core)*
**Pages:** Batch list · Batch detail (Roster/Schedule/Attendance/Tests/Fees tabs) · Create/Edit batch.
- **Create batch form:** name, subject, teacher, branch, **shift, days, timing (start–end), capacity**,
  start/end date, fee plan, status. Conflict check against teacher/room availability.
- **Batch table:** Name · Subject · Teacher · Branch · Shift · Days/Time · Enrolled/Capacity · Status.
- **Filters:** subject, teacher, branch, shift, day, status, fill % (full/seats-available).
- **Roster tab:** student list, add/remove, transfer, capacity bar, waitlist.
- **Actions:** create, clone batch, add students, assign teacher, mark complete, merge/split, export roster.
- **User flow:** Owner/Admin creates batch → assigns teacher & schedule → enrolls students (from
  CRM conversions or directory) → batch runs (attendance/tests/fees) → completion/certificates.

## 7.5 Subject Management
**Pages:** Subjects list · Subject form. **Fields:** name, code, category (Science/Arts/Test-prep),
default teacher(s), color. **Used by:** batches, tests, question bank, timetable.

## 7.6 Teacher Management
**Pages:** Teacher list · Teacher profile (Batches/Schedule/Performance/Payroll/Docs) · Add/invite.
- **Form:** name, contact, CNIC, qualifications, subjects, branches, employment type, salary/per-
  session rate, joining date, documents.
- **Table:** Name · Subjects · Branch · Batches · Students · Avg result · Status.
- **Actions:** assign to batch, set availability, view performance (AI insights), run payroll, message.
- **User flow:** add teacher → set subjects & availability → assign to batches → teaches → performance
  & payroll tracked.

## 7.7 Attendance
**Pages:** Mark attendance (per batch/session) · Attendance register · Analytics.
- **Mark UI:** batch + date → student grid with **Present/Absent/Late/Leave** toggles, "mark all
  present", bulk, search; biometric/QR import optional; **on save → auto WhatsApp absent alert to parents**.
- **Register table:** student rows × date columns, % per student, color cells.
- **Filters:** batch, branch, date range, status, below-threshold (<75%).
- **Actions:** mark, edit (audited), export, send absentee alerts, regularize/leave-approval.
- **User flow:** Teacher opens today's batch → marks → saves → parents notified → analytics updates
  → AI flags chronic absentees.

## 7.8 Homework
**Pages:** Homework list · Assign homework · Submissions.
- **Assign form:** batch, subject, title, description, attachments, due date, marks (optional).
- **Submissions:** student × status (assigned/submitted/late/graded), file/photo upload, grade + remark.
- **Filters:** batch, subject, status, due date. **Actions:** assign, remind (WhatsApp), grade, return.
- **Flow:** Teacher assigns → students/parents notified → submit → teacher grades → visible in portal.

## 7.9 Assignments
Same engine as homework but **graded & weighted** into the gradebook; supports rubrics, resubmission,
plagiarism-note field. Pages: Assignment list · Create · Submissions/Gradebook.

## 7.10 Tests & Mock Exams
**Pages:** Test list · Create test (MCQ/Subjective/Mixed) · Conduct · Results · Merit list.
- **Create test form:** title, batch(es)/subject, type, total marks, duration, date, syllabus/topics,
  **source: manual / from Question Bank / AI-generated**, randomization, attempt rules.
- **Mock Entry Tests:** MDCAT/ECAT-pattern full-length, sectional, negative marking, timer, OMR or online.
- **Results page:** marks table, percentage, rank, grade, section-wise breakdown, **merit list**,
  publish → notify students/parents.
- **Filters:** batch, subject, type, date, published/draft.
- **Actions:** create, duplicate, schedule, conduct (online), enter marks/OMR import, auto-grade
  (MCQ), publish, generate merit list, export.
- **Flow:** Teacher/Exam Coord builds test → schedules → students take (online/OMR/paper) → graded →
  results published → analytics + AI insights. (Full exam engine in [09](09-academic-exam-finance.md).)

## 7.11 Question Bank
**Pages:** Question list · Add/Import question · Topics/Tags · Review queue.
- **Question form:** subject, topic/sub-topic, difficulty, type (MCQ/short/long), stem, options +
  correct, explanation, marks, tags, source, image/LaTeX. Bulk import (CSV/Word), AI generate.
- **Table:** Subject · Topic · Type · Difficulty · Usage count · Status (draft/approved).
- **Filters:** subject, topic, difficulty, type, tag, approval status.
- **Actions:** add, import, AI-generate, approve (Exam Coord), tag, use in test/paper.

## 7.12 OMR Exams
**Pages:** OMR test setup · Sheet template · Scan/Upload · Verification · Results.
- **Setup:** answer key, sections, negative marking, sheet template (roll# bubbles + answers).
- **Scan flow:** upload scanned sheets / mobile-scan → OCR bubble detection → exceptions queue
  (ambiguous marks) → manual fix → auto-grade → results + merit list.
- **Actions:** generate sheets (PDF), print, scan, verify, grade, publish. **Flow** integrates with Tests.

## 7.13 Fee Management
**Pages:** Fee plans · Invoices · Collect (counter) · Defaulters · Discounts · Scholarships · Statements.
- **Fee plan form:** name, amount, frequency (one-time/monthly/installments), due day, late-fee rule,
  applicable batch/program.
- **Collect (counter) screen:** search student → outstanding invoices → select → payment method
  (cash/JazzCash/Easypaisa/bank/card) → amount (allow **partial**) → **print voucher/receipt** →
  WhatsApp receipt. Keyboard-first; < 60s.
- **Invoices table:** Inv# · Student · Plan · Amount · Paid · Balance · Due date · Status (paid/
  partial/overdue) · Method.
- **Filters:** branch, batch, status, due range, method, plan.
- **Actions:** generate invoice, collect, partial pay, add discount/scholarship, waive late fee,
  refund (approval), send reminder (WhatsApp/SMS), bulk-generate monthly invoices, export.
- **Flow:** plan assigned at enrollment → invoices auto-generated → collected at counter/online →
  receipts sent → defaulters auto-reminded → owner sees collection %. (Detail in [09](09-academic-exam-finance.md).)

## 7.14 Discounts & 7.15 Scholarships
- **Discounts:** type (% or flat), reason (sibling, merit, early-bird, hardship), approval threshold,
  validity; applied to invoice/plan; logged.
- **Scholarships:** named scholarship, coverage %, criteria, sponsor, term, renewal; student-scholarship
  mapping; report of total concession.

## 7.16 Payroll
**Pages:** Payroll runs · Salary structure · Payslips. **Fields:** base, per-session, allowances,
deductions, tax, attendance/leave inputs. **Flow:** define structure → monthly run → review → approve
(Owner) → payslips (WhatsApp/email) → mark paid. (Shared with HR — [08](08-school-modules.md)/[09].)

## 7.17 Announcements
**Pages:** Announcement list · Compose. **Compose:** title, body, audience (all/branch/batch/role),
channels (in-app/WhatsApp/SMS/email), schedule, attachments. **Actions:** publish, schedule, target,
track delivery/read.

## 7.18 Certificates
**Pages:** Templates · Generate · Issued log. Designer (name, course, dates, signature, logo, QR
verify). Bulk-generate for a batch; PDF; WhatsApp/email; public verify URL.

## 7.19 ID Cards
**Pages:** Template designer · Generate · Print queue. Card (photo, roll#, name, batch, branch,
validity, barcode/QR). Bulk generate & print; reissue.

## 7.20 WhatsApp Notifications
First-class (full spec in [10 Communication](10-communication-ai.md)). In Coaching: absent alerts,
fee reminders, test results, homework, announcements, receipts — template-based, automated + manual.

## 7.21 Complaint Management
**Pages:** Complaints board · Detail · New complaint. **Fields:** complainant (student/parent/staff),
category, priority, branch, description, attachments, assigned-to, SLA. **Board:** Open → In progress
→ Resolved → Closed. **Actions:** assign, comment, resolve, escalate, satisfaction rating. **Flow:**
intake (front desk/parent portal) → assign → resolve → notify → feeds Branch Health Score.

## 7.22 Reports
Coaching report hub: admissions/conversion, batch fill, attendance, test/merit, fee collection &
defaulters, teacher performance, branch comparison. (Full catalog in [11 Reporting](11-reporting-analytics.md).)

---

### Coaching daily-operations flow (front desk + teacher)
1. **Front Desk:** new inquiries → follow-ups → convert → register → collect fee → print ID.
2. **Teacher:** open batch → mark attendance → assign/grade homework → run weekly test → publish.
3. **Accountant:** generate monthly invoices → collect → chase defaulters → reconcile.
4. **Owner:** glance dashboard → act on AI insights.

---

*← [06 Owner Dashboard](06-owner-dashboard.md) · Continue to → [08 School Modules](08-school-modules.md)*
