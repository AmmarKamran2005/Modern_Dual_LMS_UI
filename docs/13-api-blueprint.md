# 13 · API Blueprint (no code)

Covers **Spec Part 15** and output **§8 API Blueprint**. What the backend team must build.

---

## 13.1 Conventions
- **REST**, resource-oriented, JSON. Base: `/api/v1`. Versioned.
- **Tenant context** resolved from the authenticated user (JWT claim `org_id`) — never from the
  client body. All endpoints implicitly scoped to org + user's location/mode scope.
- **Standard params:** `?page&pageSize&sort&search&filter[...]&from&to&location&mode`.
- **Responses:** `{ data, meta: { pagination }, errors }`. Consistent error envelope + codes.
- **Idempotency-Key** header on payments, sends, bulk generators.
- **Webhooks** for payment gateways, WhatsApp delivery, OMR scan completion.

## 13.2 Authentication strategy
- **JWT access token (short)** + **refresh token (rotating, httpOnly cookie)**.
- Endpoints: `POST /auth/register`, `/auth/login`, `/auth/refresh`, `/auth/logout`,
  `/auth/forgot-password`, `/auth/reset-password`, `/auth/verify-email`, `/auth/verify-otp`,
  `/auth/2fa/setup`, `/auth/2fa/verify`, `/auth/social/{provider}`, `/auth/invite/accept`.
- **2FA** challenge step in login; **OTP** via SMS/WhatsApp/email.
- Sessions/devices: `GET /auth/sessions`, `DELETE /auth/sessions/{id}`.

## 13.3 Permission strategy
- **RBAC enforced server-side** per endpoint via `module.resource.action` permission checks +
  scope (location/mode) filter. Middleware: authenticate → resolve tenant → load effective
  permissions → authorize → scope-filter query. Owner bypasses scope. Every mutation → audit log.

## 13.4 Endpoint categories

### Platform / Tenant
`/organizations` (settings, branding, modes, billing) · `/locations` (branches+campuses) ·
`/sessions` (academic) · `/roles` · `/permissions` · `/users` · `/invites` · `/audit-logs` ·
`/notifications` · `/files` (upload/sign) · `/search` (global).

### Auth
(see 13.2)

### Coaching
`/crm/leads` (+`/activities`,`/convert`) · `/crm/pipeline` · `/students` · `/enrollments` ·
`/batches` (+`/roster`,`/schedule`) · `/subjects` · `/teachers` · `/attendance` · `/homework` ·
`/assignments` · `/tests` (+`/questions`,`/results`,`/merit`) · `/question-bank` · `/omr` ·
`/certificates` · `/id-cards` · `/complaints`.

### School
`/admissions/applications` · `/classes` · `/sections` · `/class-subjects` · `/timetable`
(+`/slots`,`/clashes`,`/substitutions`) · `/rooms` · `/attendance` · `/exams` (+`/marks`,
`/results`,`/result-cards`,`/merit`) · `/transport` (`/routes`,`/vehicles`,`/drivers`) ·
`/library` (`/books`,`/issues`,`/fines`) · `/hostel` · `/discipline` · `/events` · `/inventory`.

### Shared core
**Finance:** `/fee-plans`, `/invoices`, `/payments`, `/discounts`, `/scholarships`, `/expenses`,
`/payroll` (`/structures`,`/runs`,`/payslips`), `/finance/reports`, `/finance/dashboard`.
**Communication:** `/messages`, `/conversations`, `/broadcasts`, `/templates`, `/automations`,
`/comms/logs`, `/comms/settings`.
**AI:** `/ai/insights`, `/ai/risk`, `/ai/dropout`, `/ai/forecast`, `/ai/teacher-insights`,
`/ai/questions/generate`, `/ai/papers/generate`, `/ai/remarks/generate`, `/ai/study-plan`,
`/ai/cv-screen`, `/ai/ask` (NL query).
**Reporting:** `/reports/{category}`, `/reports/builder`, `/reports/schedule`, `/dashboards/{role}`.
**HR:** `/staff`, `/leave`, `/recruitment` (`/jobs`,`/applicants`), `/appraisals`.

### Portals (scoped, read-mostly)
`/portal/teacher/*`, `/portal/student/*`, `/portal/parent/*` (overview, attendance, results, fees,
homework, messages, pay).

### Integrations / Webhooks
`/integrations/whatsapp`, `/integrations/payments/{jazzcash|easypaisa|stripe}`,
`/webhooks/payments`, `/webhooks/whatsapp`, `/webhooks/omr`.

## 13.5 Typical resource verbs (pattern)
`GET /resource` (list+filters) · `POST /resource` (create) · `GET /resource/{id}` ·
`PATCH /resource/{id}` · `DELETE /resource/{id}` (soft) · plus **action sub-resources**
(`POST /invoices/{id}/payments`, `POST /leads/{id}/convert`, `POST /exams/{id}/publish`,
`POST /broadcasts/{id}/send`, `POST /timetable/slots/{id}/substitute`).

## 13.6 Non-functional API requirements
Rate limiting per org; pagination defaults; bulk endpoints (`POST /invoices/bulk-generate`,
`POST /attendance/bulk`); async job pattern (`202 + jobId` → poll `/jobs/{id}` / webhook) for
reports, broadcasts, AI, OMR; consistent error codes; OpenAPI/Swagger spec; full audit; data export
(GDPR-style) per tenant.

---

*← [12 Database Blueprint](12-database-blueprint.md) · Continue to → [14 Design System](14-design-system.md)*
