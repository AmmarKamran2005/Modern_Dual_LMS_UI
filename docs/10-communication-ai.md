# 10 · Communication Hub · AI Layer

Covers **Spec Parts 11 & 12**.

---

# PART 11 — Communication Hub

## 11.1 Channels
- **WhatsApp Business API (primary)** — templates, media, delivery/read receipts, two-way inbox.
- **SMS** — gateway (Telenor/Jazzcash/Twilio) for OTP + alerts where WhatsApp unavailable.
- **Email** — receipts, report cards, newsletters, statements.
- **In-app notifications** — bell center + portal alerts.
- **Push** (PWA) — optional.

## 11.2 Communication Center (screens)
1. **Unified Inbox** — two-way WhatsApp/SMS conversations; assign to staff; tags; canned replies;
   student/lead context panel beside the chat.
2. **Broadcast/Compose** — audience builder (all / branch-campus / batch-class-section / role /
   defaulters / custom segment), channel select, template or free text, attachments, schedule,
   personalization tokens ({name}, {fee_due}, {batch}); preview; cost/credit estimate; send.
3. **Templates** — manage approved WhatsApp templates + SMS/email templates (bilingual EN/UR);
   categories; variables; approval status.
4. **Automations** — rule builder: **trigger → condition → channel → template → timing**.
5. **Delivery logs & analytics** — sent/delivered/read/failed, per campaign, opt-outs, credits used.
6. **Settings** — sender numbers, credits/top-up, quiet hours, opt-out management, DLT/compliance.

## 11.3 Standard automations (pre-built)
| Automation | Trigger | Channel |
|-----------|---------|---------|
| **Absent Alert** | Attendance marked absent | WhatsApp/SMS to parent |
| **Fee Reminder** | Invoice due in X days / overdue | WhatsApp + SMS |
| **Fee Receipt** | Payment collected | WhatsApp/email |
| **Result Announcement** | Result published | WhatsApp/portal |
| **Homework Reminder** | Homework assigned / due tomorrow | WhatsApp/in-app |
| **Holiday Notice** | Event/holiday published | Broadcast |
| **Birthday wish** | Student DOB | WhatsApp |
| **Admission welcome** | Student enrolled | WhatsApp |
| **Low attendance warning** | <75% threshold | WhatsApp to parent |
| **Test/PTM reminder** | Scheduled exam/meeting | WhatsApp |

## 11.4 UI components
Inbox (conversation list + thread + context rail), audience builder, template editor with variable
chips, automation rule canvas, schedule picker, delivery status badges, credit meter, segment saver.

---

# PART 12 — AI Layer

A cross-platform **AI co-pilot** (powered by Claude/Anthropic). Each feature lives *inside* the
relevant workflow **and** is aggregated in an **AI Hub** (`/app/ai`).

## 12.1 AI Hub
Landing with insight feed, model-driven cards, "Ask EduSphere" natural-language query bar
("Which branch has the worst collection this month?"), and tiles for each AI module below.

## 12.2 Modules (screens & workflows)

### 1. AI Student Risk Prediction
- **What:** flags students at risk (academic decline + attendance drop + fee delinquency + behavior).
- **Screen:** Risk board — student list with **risk score**, contributing factors, trend; filter by
  batch/class/branch; recommended action (counsel, parent meeting, fee plan).
- **Flow:** nightly scoring → flags surface on Owner dashboard + teacher portal → assign intervention
  → track outcome.

### 2. AI Dropout Prediction
- **What:** probability a student leaves next term; cohort + individual view.
- **Screen:** Dropout risk dashboard — at-risk count, drivers, retention recommendations, "save list"
  → trigger comms/discount/counseling. Measures recovered students.

### 3. AI Revenue Forecasting
- **What:** projects next 1–3 months revenue per location & consolidated (enrollment trend, fee
  schedule, churn, seasonality).
- **Screen:** Forecast chart (actual vs projected ± confidence band), scenario sliders (intake,
  churn, fee change), assumptions panel.

### 4. AI Teacher Insights
- **What:** teacher effectiveness from results, attendance reliability, feedback, workload.
- **Screen:** Teacher insight cards — strengths, watch-outs, coaching suggestions; feeds Teacher
  Performance widget [06](06-owner-dashboard.md).

### 5. AI Performance Analytics
- **What:** student/class/batch performance patterns; topic-wise weakness; "concepts to reteach".
- **Screen:** Heatmaps + narrative summary per class/subject; individualized weak-area lists.

### 6. AI Question Generator
- **What:** generate questions by subject/topic/difficulty/type with answers + explanations.
- **Screen:** prompt form → generated set → review/edit/approve → push to Question Bank. (In [07](07-coaching-modules.md)/[09].)

### 7. AI Paper Generator
- **What:** assemble a full paper from a blueprint (marks distribution, topic weightage, difficulty
  mix) using Question Bank + generation.
- **Screen:** blueprint builder → generate → preview/balance → export print + key.

### 8. AI Report Card Comments
- **What:** draft personalized, tone-controlled remarks per student from marks/attendance/behavior.
- **Screen:** inside Result Card generation — "Generate remarks" → editable suggestions (EN/UR),
  bulk for a class; teacher approves.

### 9. AI Parent Assistant
- **What:** parent-facing chatbot in the portal: "How is my child doing?", fee balance, next exam,
  attendance — answered from that child's data; multilingual (EN/UR).
- **Screen:** chat widget in Parent Portal + suggested questions; escalates to staff inbox.

### 10. AI Student Study Planner
- **What:** personalized study plan from syllabus, exam dates, weak areas, available time.
- **Screen:** in Student Portal — goal input → generated weekly plan → adjustable → reminders;
  adapts to results.

### 11. AI CV Screening (HR)
- **What:** rank job applicants vs a role's requirements; summarize CVs; flag fit/gaps.
- **Screen:** in HR Recruitment — upload/parse CVs → ranked shortlist with rationale → shortlist/reject.

## 12.3 AI UX & governance
- Every AI output is **editable & attributable** ("AI-generated, review before use"); humans approve
  publishes (papers, remarks, comms).
- Confidence indicators; "explain this insight" expander; feedback thumbs to improve.
- Data privacy: AI uses tenant-scoped data only; opt-out per org; audit of AI actions.
- Bilingual outputs (EN/UR).

---

*← [09 Academic/Exam/Finance](09-academic-exam-finance.md) · Continue to → [11 Reporting & Analytics](11-reporting-analytics.md)*
