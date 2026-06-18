# 12 · Database Blueprint (ERD-level, no SQL)

Covers **Spec Part 14** and output **§7 Database Blueprint**. Entities, relationships, ownership.
Every tenant-owned entity carries **`organization_id`** (omitted per-row below for brevity) plus
standard audit columns (`created_at, created_by, updated_at, updated_by, deleted_at`).

---

## 12.1 Ownership hierarchy (top-down)
```
Organization
 ├─ User ─< UserRole >─ Role ─< RolePermission >─ Permission
 ├─ Location (type: BRANCH | CAMPUS)
 │    └─ AcademicSession
 │          ├─ Batch        (coaching)   ──< Enrollment >── Student
 │          └─ Class ─ Section (school)  ──< Enrollment >── Student
 ├─ Subject
 ├─ Staff (Teacher/Admin/Accountant/…)
 ├─ Finance (FeePlan, Invoice, Payment, Expense, Payroll…)
 ├─ Communication (Message, Template, Automation…)
 └─ AuditLog
```

## 12.2 Core / Platform entities
| Entity | Key attributes | Relationships |
|--------|----------------|---------------|
| **Organization** | name, logo, country, currency, timezone, modes_enabled, fiscal_start, plan | 1─∞ Location, User, Subject, Staff |
| **User** | name, email, phone, password_hash, status, locale, 2fa | ∞─∞ Role; 1─1 Staff/Student/Parent (via person link) |
| **Role** | name, is_system, description | ∞─∞ Permission; ∞─∞ User |
| **Permission** | key (`module.resource.action`) | ∞─∞ Role |
| **UserRole** | user_id, role_id, **scope (location/mode)** | join |
| **Location** | **type (BRANCH/CAMPUS)**, name, address, principal/incharge, settings | ∞ AcademicSession; belongs to Org |
| **AcademicSession** | name, start, end, terms[], is_active | belongs to Location; 1─∞ Batch/Class |
| **AuditLog** | actor, action, entity, before, after, ip, at | polymorphic |
| **Notification** | user_id, type, payload, read_at | belongs to User |

## 12.3 Coaching-mode entities
| Entity | Key attributes | Relationships |
|--------|----------------|---------------|
| **Batch** | name, subject_id, teacher_id, location_id, session_id, shift, days[], start_time, end_time, capacity, status, fee_plan_id | ∞ Enrollment; 1 Subject; 1 Teacher |
| **Lead** | name, phone, program, source, stage, owner_id, score, follow_up_at, lost_reason | 1─∞ LeadActivity; →converts to Student |
| **LeadActivity** | lead_id, type, note, at, by | belongs to Lead |
| **Enrollment** | student_id, batch_id (or class/section), session_id, status, joined_at | links Student↔Batch/Class |

## 12.4 School-mode entities
| Entity | Key attributes | Relationships |
|--------|----------------|---------------|
| **Class** | name/grade, location_id, session_id, incharge_id, capacity | 1─∞ Section; ∞─∞ Subject |
| **Section** | name, class_id, incharge_id, room_id, capacity | ∞ Enrollment |
| **ClassSubject** | class_id, subject_id, teacher_id, grading_scheme | join |
| **Application** (admission) | applicant, class_applied, status, docs | →Student on accept |

## 12.5 People
| Entity | Key attributes | Relationships |
|--------|----------------|---------------|
| **Student** | roll_no, name, cnic/bform, dob, gender, photo, guardian_id, status | ∞ Enrollment; ∞ ParentLink; 1─∞ Invoice/Attendance/Result |
| **Parent/Guardian** | name, phone, cnic, relation | ∞─∞ Student (ParentLink) |
| **Staff** | name, contact, cnic, type, designation, qualifications, join_date, salary_structure_id | 1 User; teaches Batch/Class; payroll |
| **TeacherSubject** | staff_id, subject_id | join |
| **Subject** | name, code, type, color | used across batches/classes/exams |

## 12.6 Academic & attendance
| Entity | Key attributes | Relationships |
|--------|----------------|---------------|
| **Attendance** | student_id, date, status, batch/section_id, marked_by | belongs Student + Batch/Section |
| **Timetable** | session_id, class/batch_id | 1─∞ TimetableSlot |
| **TimetableSlot** | day, period, subject_id, teacher_id, room_id, batch/section_id | clash-checked |
| **Room** | name, type, capacity, location_id | used by slots |
| **Substitution** | date, slot_id, absent_teacher_id, substitute_id | belongs Slot |
| **Homework/Assignment** | batch/class_id, subject_id, title, due, marks | 1─∞ Submission |
| **Submission** | homework_id, student_id, status, file, grade, remark | join |

## 12.7 Examination
| Entity | Key attributes | Relationships |
|--------|----------------|---------------|
| **Exam** | title, type, location_id, session_id, total_marks, duration, date, scheme, anti_cheat_config | ∞ ExamSubject/ExamQuestion |
| **ExamSubject** | exam_id, subject_id, class/batch_id, max_marks | join |
| **Question** | subject_id, topic, difficulty, type, stem, options[], answer, explanation, marks, status | ∞ ExamQuestion (QuestionBank) |
| **ExamQuestion** | exam_id, question_id, order, section | join |
| **ExamAttempt** | exam_id, student_id, started, submitted, integrity_log | 1─∞ Answer |
| **Answer** | attempt_id, question_id, response, is_correct, marks | join |
| **Result** | exam_id, student_id, marks, percentage, grade, gpa, position, remarks | belongs Student+Exam |
| **OmrSheet** | exam_id, student_id, scan_url, parsed, exceptions | links to Result |

## 12.8 Finance
| Entity | Key attributes | Relationships |
|--------|----------------|---------------|
| **FeePlan / FeeHead** | name, amount, frequency, due_rule, late_rule, applicable_to | →Invoice |
| **Invoice/Challan** | number, student_id, plan/heads[], amount, due_date, status, location_id | 1─∞ Payment; discounts |
| **Payment** | invoice_id, amount, method, txn_ref, collected_by, at, receipt_no | belongs Invoice |
| **Discount** | invoice/student_id, type, value, reason, approved_by | applied to Invoice |
| **Scholarship** | name, coverage, sponsor, criteria | ∞ Student |
| **Expense** | category, amount, date, vendor, location_id, approver | ledger |
| **SalaryStructure** | staff_id, base, allowances[], deductions[] | →Payroll |
| **PayrollRun / Payslip** | period, staff_id, gross, deductions, net, status | belongs Staff |

## 12.9 Optional school modules
| Entity | Key attributes |
|--------|----------------|
| **TransportRoute / Vehicle / Driver / StudentRoute** | route, stops[], fare; vehicle reg/capacity; driver; mapping |
| **Book / LibraryMember / BookIssue / Fine** | catalog; issue/return; overdue fine |
| **HostelBuilding / Room / Allocation / MessPlan** | rooms, capacity, residents |
| **DisciplineIncident** | student, type, severity, action, points |
| **Event / EventRsvp** | type, date, audience, attendance |
| **InventoryItem / StockMovement / Vendor / Requisition** | assets, in/out, purchase |

## 12.10 Communication & AI
| Entity | Key attributes |
|--------|----------------|
| **Message / Conversation** | channel, to, body, status, thread, assigned_to |
| **MessageTemplate** | name, channel, language, body, variables, approval_status |
| **Automation** | trigger, condition, channel, template_id, timing, active |
| **AiInsight** | type, entity, score, narrative, severity, status, generated_at |
| **AiJob** | type (paper/remark/forecast), input, output, model, status |

## 12.11 Key relationship rules
- **Location.type** discriminates Branch vs Campus — shared FK target for Finance/HR/Comms.
- **Enrollment** is the polymorphic link: Student ↔ (Batch | Class+Section) — one model, mode flag.
- **Student/Parent/Staff** each link to a **User** for auth; a person can hold multiple roles.
- **Invoice** is mode-agnostic (works for batch fees and class challans).
- Soft-delete + audit everywhere; financial rows are immutable (corrections via reversing entries).
- All queries filtered by `organization_id` (+ scope) at the data layer.

---

*← [11 Reporting](11-reporting-analytics.md) · Continue to → [13 API Blueprint](13-api-blueprint.md)*
