# 08 · School / College Management Modules

Covers **Spec Part 7**. Core unit = **Class + Section** within a **Campus** and **Academic Session**.
For each module: **UI Structure · Workflows · Screens · Components.**

---

## 8.1 Campus Management
**Screens:** Campus list · Campus detail · Add/Edit campus.
- **Fields:** name, code, address, principal, contact, logo, grading scheme, session calendar,
  enabled modules (transport/library/hostel).
- **Detail tabs:** Overview (students, staff, classes counts) · Classes · Staff · Fees · Reports.
- **Workflow:** Owner adds campus → assigns Campus Admin → configures classes/sessions → operational.

## 8.2 Academic Sessions
**Screens:** Sessions list · Session setup · Promotion wizard.
- **Fields:** name (2025–2026), start/end, **terms** (Term 1/2/3 or semesters), holiday calendar,
  current/active flag.
- **Promotion wizard:** end-of-session → select class → promote students to next class/section,
  carry balances, mark pass/repeat, archive session. **Critical year-end workflow.**

## 8.3 Class Management
**Screens:** Classes list · Class detail · Add class.
- **Fields:** name/grade, campus, session, class-incharge, capacity, subjects, fee head mapping.
- **Detail:** sections, students, subjects, timetable, results. **Workflow:** create class → add
  sections → assign incharge & subjects → enroll students.

## 8.4 Section Management
**Screens:** Sections under a class. **Fields:** name (A/B/C), capacity, section-incharge, room.
Reassign students between sections; balance sizes.

## 8.5 Subject Management
**Screens:** Subjects list · Subject form · Class-subject mapping. **Fields:** name, code, type
(core/elective/practical), credit/weight, teacher, applicable classes, grading scheme. Used by
timetable, exams, gradebook.

## 8.6 Timetable
(Full engine in [09 Academic](09-academic-exam-finance.md).) **Screens:** Class timetable · Teacher
timetable · Builder (drag periods) · Clash view. **Components:** grid (days × periods), draggable
subject-teacher blocks, clash badges, room column, substitute overlay, print/export.

## 8.7 Attendance
**Screens:** Daily attendance (section) · Subject-wise (college) · Register · Analytics.
- **Mark UI:** section + date → roll-call grid (Present/Absent/Late/Leave), "all present", reasons;
  **auto WhatsApp absent alert**; biometric/RFID import optional.
- **Workflows:** class-incharge marks daily (school) OR per-period (college); leave applications;
  below-75% flags; monthly attendance report to parents.

## 8.8 Examinations
**Screens:** Exam scheduler · Datesheet · Marks entry · Result processing. (Engine in [09].)
- **Workflow:** define exam (Term/Mid/Final/Weekly/Monthly) → datesheet → conduct → marks entry
  (per subject/teacher) → moderation → **result processing** → result cards → publish.

## 8.9 Result Cards
**Screens:** Template designer · Generate · Publish · View (portal).
- **Components:** subject-wise marks, grade, total, %, GPA, position/rank, attendance, remarks
  (AI-assisted teacher comments), term comparison, signatures, logo. Bulk generate per class →
  publish → parents/students notified → printable PDF.

## 8.10 Homework & 8.11 Assignments
Same engine as Coaching ([07](07-coaching-modules.md)) scoped to class/section/subject. Diary view
for parents; teacher assigns per section; submissions & grading; portal visibility.

## 8.12 Fee Collection
**Screens:** Fee structure (per class/fee head) · Voucher/challan generation · Collect · Defaulters ·
Concessions. (Detail in [09 Finance](09-academic-exam-finance.md).)
- **Fee heads:** tuition, admission, exam, transport, lab, library, annual.
- **Workflow:** structure per class → **bulk-generate monthly/term challans** → print/WhatsApp →
  collect (counter/online) → receipts → defaulter reminders → arrears carried at promotion.
- **Components:** challan template (bank-payable), counter collect, partial/installment, sibling discount.

## 8.13 Transport
**Screens:** Routes · Vehicles · Drivers · Student-route mapping · Fees · Live (optional GPS).
- **Fields:** route name, stops, fare per stop, vehicle (reg, capacity), driver (license, contact).
- **Workflows:** create route → assign vehicle/driver → map students to stops → transport fee added
  to fee head → attendance/pickup (optional) → parent notifications.

## 8.14 Library
**Screens:** Catalog · Issue/Return · Members · Fines · Stock.
- **Fields:** book (title, author, ISBN, category, copies, shelf), member (student/staff), issue
  (due date), fine rule.
- **Workflows:** catalog books → issue (barcode) → return → overdue fines → stock audit. Components:
  search, barcode scan, due/overdue board.

## 8.15 Hostel
**Screens:** Buildings/Rooms · Allocation · Residents · Attendance · Mess · Fees · Complaints.
- **Workflows:** define buildings/rooms (capacity) → allocate students → hostel attendance →
  mess plan → hostel fee head → visitor/leave log → warden complaints.

## 8.16 Discipline
**Screens:** Incidents · Merit/Demerit · Actions · Reports.
- **Fields:** student, incident type, severity, date, reporter, action (warning/detention/fine/
  suspension), points. **Workflow:** report incident → review → action → notify parent → track
  behavior score (feeds student profile & AI risk).

## 8.17 Events
**Screens:** Event calendar · Create event · RSVP/Attendance · Gallery.
- **Fields:** title, type (sports/exam/PTM/holiday/trip), date/time, audience, venue, fee (if any).
- **Workflows:** create → publish to calendar → notify → RSVP/permission slips → attendance → gallery.

## 8.18 Parents Portal
**Screens (per child switcher):** Overview · Attendance · Results/Report cards · Fees (view/pay) ·
Homework/Diary · Timetable · Announcements · Messages (teacher chat) · PTM booking · Documents.
- **Components:** child switcher, alert cards (absent/late/fee due/new result), pay-fee button,
  teacher chat, meeting scheduler.

## 8.19 Teacher Portal
**Screens:** My Day · My Timetable · Mark Attendance · Gradebook · Homework/Assignments · Exams/
Marks entry · Lesson plans/syllabus pacing · Messages · Leave · Payslip. Mobile-friendly.

## 8.20 Student Portal
**Screens:** Dashboard · Timetable · Attendance · Homework/Assignments (submit) · Exams (take/
results) · Report cards · Fees · Library (issued books) · Announcements · AI Study Planner ·
Documents/ID/Certificates.

## 8.21 Payroll & 8.22 HR
**HR Screens:** Staff directory · Recruitment (job posts, applicants, **AI CV screening**) ·
Attendance/biometric · Leave management (apply/approve/balance) · Documents/contracts · Appraisals.
**Payroll Screens:** salary structures, monthly run, allowances/deductions/tax, payslips, bank file
export, loans/advances. (Shared with Coaching payroll.)

## 8.23 Inventory
**Screens:** Items/Assets · Categories · Stock in/out · Purchase · Vendors · Issue/Requisition ·
Low-stock alerts · Reports. **Use:** uniforms, books, lab equipment, furniture, stationery.

---

### School daily-operations flow
1. **Class-incharge:** mark daily attendance → set diary/homework → enter marks at exam time.
2. **Front Desk/Admissions:** process applications → admit → assign class/section → generate challan.
3. **Accountant:** bulk-generate challans → collect → defaulter follow-up → reconcile.
4. **Parent:** open portal → check attendance/results → pay fee → message teacher.
5. **Owner:** campus comparison & AI insights on dashboard.

---

*← [07 Coaching Modules](07-coaching-modules.md) · Continue to → [09 Academic, Exams & Finance](09-academic-exam-finance.md)*
