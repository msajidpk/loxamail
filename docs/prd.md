# LoxaMail Billing & Client Portal — Product Requirements Document

**Status:** Design only. v1 is designed in full detail. v2 and v3 are designed for, not built.
**Date:** 2026-11-21
**Decision update:** 2026-11-21 owner decisions applied to ORM, money, payments, currencies/FX, proof approval, automation, billing cycles, tax, and repository scope.
**Schema re-check:** 2026-11-21 — consistent; see architecture §4.9.
**Remaining owner input:** see [§9 Open questions](#9-open-questions).
**Companion:** [`docs/architecture.md`](architecture.md).

---

## 1. Product goal

Build a WHMCS-style billing and client management platform for LoxaMail that is:

- **A new, standalone repository.** The legacy app is out of scope: it does not need to keep running, and no data will be migrated from it.
- **Product-agnostic at the core.** Hosting, domains, email, and future products are plug-ins, not special cases in billing.
- **Correct with money.** All monetary values are `BigInt` integer minor units plus an explicit currency code, wrapped in a `Money` value object in `packages/core` and serialized as `{ amount: string, currency }` at every boundary.
- **Auditable.** Every money and service state change has an immutable audit entry.
- **Automated but safe.** Recurring billing, reminders, suspension, and termination happen in a separate worker with idempotent jobs and admin-configurable thresholds.
- **Pakistan-first at launch.** Manual Bank Transfer is the only production gateway. Stripe is unavailable at launch. A stub gateway proves the interface and a local gateway is planned for v1.1.

This is not a clone of WHMCS. It borrows the useful operating model and deliberately avoids the parts listed in §6.

---

## 2. Decisions and assumptions

All items below are confirmed unless marked **FLAG**, which still needs owner confirmation.

| # | Decision | Status / consequence |
|---|---|---|
| A1 | Next.js App Router, TypeScript strict, Zod validation | Confirmed. |
| A2 | PostgreSQL + **Prisma**. Money is `BigInt` minor units. A `Money` value object lives in `packages/core` and is serialized as `{ amount: string, currency }` at **every** boundary — server actions, route handlers, and props. A lint/CI rule rejects raw `number` money. | Confirmed. See architecture §2.1. |
| A3 | Better Auth for authentication | Confirmed. Better Auth owns the auth tables; staff/client identity lives in `users`, profile data in `clients`. |
| A4 | BullMQ + Redis in a separate `apps/worker` app | Confirmed. Web and worker share `packages/core`. |
| A5 | Tailwind + shadcn/ui | Confirmed. **FLAG:** shadcn/ui components are copied into the repo; React 19 compatibility of each component must be checked when added. |
| A6 | Monorepo: `apps/web`, `apps/worker`, `packages/db`, `packages/core`, `packages/gateways`, `packages/modules` | Confirmed. |
| A7 | Launch payments: **Manual Bank Transfer only**, plus a **stub gateway** to prove the `PaymentGateway` interface. | Confirmed. Approval SLA is **4 business hours**, with email alerts to billing staff, a fallback approver role, and fraud checks: unique bank reference number, amount must match invoice, duplicate file-hash detection. |
| A8 | Gateway interface allows JazzCash / Easypaisa / PayPal / Stripe later. **v1.1: local gateway** is on the roadmap. | Confirmed. No concrete external gateway in v1. |
| A9 | Currencies **PKR (base)** and **USD**, with an **admin-managed exchange rate setting**. Money remains integer minor units + currency code. | Confirmed. No live/automatic FX feed; the rate is data in `settings`. |
| A10 | Tax: configurable rules, **exclusive by default**, **effective-from dates per rate**, rates stored as **data only** (no hardcoded rates). | Confirmed. The owner supplies rate values through the admin UI. |
| A11 | Docker Compose on a VPS: web, worker, Postgres, Redis | Confirmed. **FLAG:** backups, TLS termination, and log retention still need values; see Open questions. |
| A12 | Business is Pakistan-based; Stripe unavailable at launch | Confirmed. |
| A13 | v1 includes support desk, KB, announcements, notifications, audit logs | Confirmed. |
| A14 | v2 cPanel/WHM and v3 registrar are design-only | Confirmed. No core schema changes when they are added. |
| A15 | **The legacy app is out of scope.** New standalone repository; no requirement to keep the old app running or migrate its data. | Confirmed. |

### 2.1 Automation defaults (admin-configurable, never constants)

| Setting | Default |
|---|---|
| Renewal invoice generated before due date | 7 days |
| Payment reminders | −3 days, +1 day, +3 days, +7 days |
| Auto-suspend | 7 days overdue |
| Auto-terminate | 30 days overdue |
| Proof approval SLA | 4 business hours |

All five are `settings` rows editable by an admin. Defaults are seed data, not code constants.

### 2.2 Billing cycles

The v1 catalogue offers exactly: **monthly, quarterly, semi-annual, annual, biennial**. These are validated by a core allow-list; the database keeps `(cycle unit, count)` so v3 can add longer domain terms without a migration.

### 2.3 Money handling

- **Internal type.** `packages/core` owns `Money { amount: bigint; currency: "PKR" | "USD" }`. `amount` is a signed integer count of minor units: paisa for PKR, cents for USD. Prisma persists every `*Minor` column as `BigInt` with a companion currency column; no `Float`, `Decimal`, or `number` is used for money.
- **Rounding.** All division uses integer math and half-up rounding once at the invoice line (`roundHalfUpDiv`). Tax is exclusive by default; tax, proration, coupons, and FX conversions never round an intermediate step and then re-round the result.
- **Boundary serialization.** Server actions, route handlers, props, job payloads, webhooks, and admin forms exchange only `{ amount: string, currency }`, where `amount` is a signed decimal string of minor units (for example, PKR 1,234.50 → `{ "amount": "123450", "currency": "PKR" }`). `MoneyWireSchema` validates this shape; raw numbers, decimal strings with points, and preformatted display strings are rejected.
- **Ownership.** Only `packages/core` converts between `Money` and the wire form. `apps/web` formats for display; core never returns formatted strings.
- **Enforcement.** ESLint/CI rejects raw `number` money and boundary payloads that are not `{ amount: string, currency }`.

---

## 3. Personas

### 3.1 Client
A customer contact with a login. Owns or belongs to one or more `clients` (customer accounts). Can browse products, place orders, view services and invoices, submit manual payment proof (including a unique bank reference), and open support tickets. Sees only data belonging to their memberships.

### 3.2 Admin
Full internal administrator. Manages staff, roles, settings (including exchange rate and automation thresholds), gateways, modules, catalogue, and all customer data. Can impersonate a client only under the safeguards in architecture §9.4 and §10.7.

### 3.3 Billing staff
Internal user focused on money. Reviews Manual Bank Transfer proofs against the 4-business-hour SLA, runs fraud checks, approves/rejects with reason, issues invoices, applies credits and coupons, records refunds, manages tax rules, and investigates the audit log. A configured subset acts as **fallback approver** when the primary approver does not respond within the SLA. Cannot change product definitions, modules, or staff permissions.

### 3.4 Support staff
Internal user focused on tickets. Works a department-scoped queue, assigns tickets, replies publicly or internally, and manages KB articles and announcements. Cannot change money or service state except by requesting a billing action.

---

## 4. v1 feature list

Priorities: **P0** = required for first production release; **P1** = required soon after, still v1; **P2** = desirable, can follow.

### 4.1 Client portal

| ID | Feature | Priority | Description |
|---|---|---|---|
| C01 | Sign up / sign in / sign out | P0 | Email + password via Better Auth; email verification and password reset. |
| C02 | Two-factor authentication | P1 | TOTP enrolment and recovery codes for clients; required for staff (A01). |
| C03 | Dashboard | P0 | Outstanding balance, next payment, open tickets, active services, recent invoices. |
| C04 | Profile & contacts | P0 | View/edit own contact details; view company/client details read-only unless permitted. |
| C05 | Client membership switching | P1 | One user can belong to multiple clients and switch active context. |
| C06 | Product catalogue | P0 | Browse product groups and products with public price per cycle/currency. |
| C07 | Product detail & config options | P0 | Select billing cycle (§2.2), currency, and required config options before ordering. |
| C08 | Checkout / place order | P0 | Review order, accept terms, submit. No online card capture. |
| C09 | Coupon entry | P1 | Apply a valid coupon at checkout; show discount before submission. |
| C10 | Order list & detail | P0 | Status, items, prices, tax, and linked services. |
| C11 | Service list & detail | P0 | Status, cycle, next billing date, config option values, provisioning status. |
| C12 | Service change request | P1 | Upgrade/downgrade or cancellation request with proration preview. |
| C13 | Invoice list & detail | P0 | Status, line items, tax, credits, payments, balance. |
| C14 | Invoice PDF | P1 | Download a read-only PDF snapshot of an issued invoice. |
| C15 | Pay by Manual Bank Transfer | P0 | See bank details, enter a **unique bank reference**, upload proof, submit for approval within the 4-business-hour SLA. |
| C16 | Payment history | P0 | Submitted, approved, rejected, and refunded transactions with reference numbers. |
| C17 | Credit balance & history | P1 | Credits received, applied, and expired. |
| C18 | Support ticket create | P0 | Subject, department, message, priority. |
| C19 | Ticket list & thread | P0 | Public replies only; internal notes are never shown to clients. |
| C20 | Ticket attachments | P1 | Upload files under the rules in architecture §10.5. |
| C21 | Knowledgebase | P1 | Browse categories and articles; search. |
| C22 | Announcements | P1 | Published announcements with date. |
| C23 | Notifications | P1 | In-app notification centre plus email for key events. |
| C24 | Notification preferences | P2 | Per-event email opt-in/out (security messages remain mandatory). |
| C25 | Client-side tax display | P0 | Invoice/cart shows tax rule, rate, exclusive treatment, and effective date. |
| C26 | Currency display | P1 | Prices shown in PKR (base) or USD using the admin-managed exchange rate setting. |

### 4.2 Admin portal

| ID | Feature | Priority | Description |
|---|---|---|---|
| A01 | Staff auth & 2FA | P0 | Better Auth login, TOTP mandatory for all staff with an internal role. |
| A02 | Roles & permissions | P0 | Role list, permission matrix, staff role assignment, fallback approver role. |
| A03 | Staff management | P0 | Invite, suspend, deactivate staff; never a client login by default. |
| A04 | Client management | P0 | Create/edit clients, status, type, contacts, user memberships. |
| A05 | Contact management | P0 | Add/edit contacts; link/unlink a login. |
| A06 | Impersonation | P1 | Time-limited, audited, reason-required client view. |
| A07 | Product groups | P0 | Create/edit groups used for catalogue navigation. |
| A08 | Products | P0 | Create/edit products: type, billing mode, tax rules, config option sets, module binding. |
| A09 | Product pricing | P0 | Per product × cycle × currency price as `BigInt` minor units; enable/disable. |
| A10 | Config options | P0 | Option groups and choices with price adjustments per currency. |
| A11 | Order management | P0 | List/view orders; accept or reject; see items and pricing snapshot. |
| A12 | Service management | P0 | List/view services; status actions; config values; provisioning state. |
| A13 | Invoice generation | P0 | Generate from an order/service; manual invoice creation; issue and void. |
| A14 | Invoice adjustment | P1 | Add line/adjustment with reason; creates audit entry; issued invoices are snapshotted. |
| A15 | Payment approval queue | P0 | Review proof and reference against SLA; run fraud checks (unique reference, amount match, duplicate file hash); approve/reject with reason; post transaction; email billing staff on new/waiting proofs. |
| A16 | Transaction ledger | P0 | Record, search, refund, and reconcile payments. |
| A17 | Credits & credit notes | P1 | Issue credits, apply to invoices, expire, and view history. |
| A18 | Coupons | P1 | Create coupon rules, usage limits, expiry, redemption report. |
| A19 | Tax rules | P0 | Create effective-dated rules with rate as data, exclusive by default, product assignment. |
| A20 | Refunds | P1 | Record a refund against a transaction; audit and notify. |
| A21 | Ticket queue | P0 | List/filter by department, status, priority, assignee. |
| A22 | Ticket handling | P0 | Assign, public reply, internal note, change status/priority. |
| A23 | Departments | P0 | Create/edit departments and route new tickets. |
| A24 | KB management | P1 | Categories, articles, publish/unpublish. |
| A25 | Announcements | P1 | Create/edit/publish announcements. |
| A26 | Email templates | P1 | Edit templates with version history; no arbitrary code execution. |
| A27 | Notification centre | P1 | Internal notifications for approvals, failures, new tickets. |
| A28 | Audit log viewer | P0 | Filter by actor, entity, action, date; immutable entries. |
| A29 | Gateway configuration | P0 | Enable Manual Bank Transfer and stub gateway; store bank details and secrets encrypted. |
| A30 | Module configuration | P0 | Enable/configure provisioning modules; per-module encrypted settings. |
| A31 | Settings | P0 | Company details, invoice numbering seed, bank details, display timezone. |
| A32 | Exchange rate management | P0 | Admin-managed PKR↔USD rate setting for display and optional USD pricing. |
| A33 | Automation settings | P0 | Edit renewal lead (7d), reminder offsets (−3/+1/+3/+7), suspend (+7), terminate (+30), SLA (4 business hours). |
| A34 | Job runs | P1 | View worker job status, attempts, failures, and idempotency keys. |
| A35 | Reports | P2 | Sales, AR/aged debt, tax summary, ticket volume, payment methods. |
| A36 | Webhook events | P1 | Inbound event log with verification result and replay protection. |
| A37 | Data export | P2 | CSV export of invoices, transactions, clients (DSAR support). |

### 4.3 Roadmap beyond v1

| Version | Scope |
|---|---|
| **v1** | Everything in §4.1/§4.2 plus milestones M0–M9. Manual Bank Transfer + stub gateway. |
| **v1.1: local gateway** | First real local payment gateway integration (JazzCash or Easypaisa — provider to be confirmed), implemented behind the existing `PaymentGateway` port with no core changes. |
| **v2** (design only now) | cPanel/WHM shared hosting provisioning module. |
| **v3** (design only now) | Domain registrar module. |

---

## 5. Explicit out of scope for v1

- **The legacy app.** It is not maintained, migrated, or used as a compatibility constraint. This is a new standalone repository.
- Credit card numbers, PAN, CVV, or any card data stored anywhere. No direct card processing.
- Concrete external gateways: Stripe, JazzCash, Easypaisa, PayPal. A **stub** gateway is included to prove the interface; a real local gateway is v1.1.
- cPanel/WHM module implementation (v2 design only).
- Domain registrar integration or domain registration/renewal implementation (v3 design only).
- Live/automatic FX conversion or exchange-rate feed. The rate is admin-managed data.
- Tax filing, legal compliance automation, or jurisdiction determination. Tax rates and effective dates are configured by the owner as data.
- Accounting integrations (QuickBooks, Xero), a general ledger, or external invoicing.
- Affiliate/reseller/white-label, multi-tenant sub-accounts, marketplace, public API for clients, mobile app.
- DNS management, nameserver management, or hosting control-panel features in the core.
- SMS or WhatsApp notifications.
- Email delivery infrastructure of our own; a configured SMTP provider is assumed and is an Open question.
- Real product names, prices, bank account details, tax rates, and SMTP credentials — supplied by the owner, not invented.

---

## 6. What WHMCS does that we deliberately will NOT copy

| WHMCS behaviour | Why we do not copy it |
|---|---|
| Monolithic PHP app with global hooks and a large template system | Modular monorepo with explicit interfaces and thin route handlers. |
| Product-specific tables such as `tblhosting`, `tbldomains`, `tblssl` | One generic `services` table plus typed module metadata. New product types need no core schema change. |
| Arbitrary module fields added as columns/key-value blobs without contracts | Module data lives in a typed `module_configs` / `service.metadata` boundary validated by Zod. |
| Floats for money in parts of the ecosystem | `BigInt` minor units inside a `Money` value object, serialized as `{ amount: string, currency }`; CI rejects raw number money. |
| Admin-centric workflows where most client actions need staff intervention | Clients self-serve catalogue, ordering, invoices, proof upload, and tickets. |
| Credit card storage and built-in merchant gateway code | Never store card data; gateways are isolated interface implementations. |
| Single `cron.php` doing unrelated work | Named, idempotent BullMQ jobs with individual retry/backoff and job-run history. |
| Broad, coarse admin roles with little ownership separation | Explicit role + permission + ownership checks in every server action and route handler. |
| Automatic suspension with hard-coded, hard-to-audit rules | Suspension/termination timings are admin-configurable settings executed by a job, with audit entries. |
| Hardcoded tax rates and cycles | Rates and cycle definitions are data; no rate or threshold is a code constant. |
| Coupon/tax logic scattered across checkout code | All calculations live in `packages/core` with unit tests. |
| Email as the primary internal workflow | In-app notification centre first; email is a delivery channel, not the system of record. |
| Template customisation via arbitrary PHP | Email templates are data with a fixed variable vocabulary. |

---

## 7. Milestones M0–M9

Each milestone is a checklist; every box must be ticked, with tests and typecheck passing, before the next milestone starts.

### M0 — Monorepo, tooling and money foundations

- [ ] Scope: pnpm workspaces `apps/web`, `apps/worker`, `packages/db`, `packages/core`, `packages/gateways`, `packages/modules`; TypeScript strict, Tailwind, shadcn/ui init; ESLint/Prettier; root Vitest; Docker Compose skeleton.
- [ ] Acceptance: `pnpm install`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, and `pnpm build` pass from a clean checkout and in CI.
- [ ] Acceptance: `packages/db` contains only the datasource and `HealthCheck`; no auth, business tables, migrations, or UI pages exist.
- [ ] Acceptance: `Money` exists in `packages/core` using `bigint` minor units plus currency; `MoneyWireSchema` emits and validates `{ amount: string, currency }` at every boundary.
- [ ] Acceptance: lint/CI rejects raw `number` money and boundary payloads that are not `{ amount: string, currency }`.
- [ ] Acceptance: `packages/core` has zero imports from Next.js, Prisma, Redis, or concrete gateway/module code.
- [ ] Acceptance: `docker compose up` starts web, worker, Postgres, and Redis with healthchecks; `/health` returns `ok`; worker logs a heartbeat.

### M1 — Auth, identity and RBAC

- [ ] Scope: Prisma schema/migrations for auth, users, clients, contacts, roles, permissions; Better Auth with email/password, verification, reset, TOTP; seeded roles including fallback approver.
- [ ] Acceptance: staff and client logins work; staff TOTP mandatory; client TOTP available.
- [ ] Acceptance: a client sees only their own membership data; a staff user without the permission gets 403.
- [ ] Acceptance: every route handler/server action calls an explicit Zod parse + role **and** ownership authorization helper; a denied-case Vitest test exists per surface.
- [ ] Acceptance: audit log records login, role change, membership change.

### M2 — Catalogue, pricing and currencies

- [ ] Scope: product groups, products, pricing (product × cycle × currency), config options, FX rate setting, admin CRUD, public/client catalogue.
- [ ] Acceptance: exactly five cycles offered — monthly, quarterly, semi-annual, annual, biennial — enforced by a core allow-list.
- [ ] Acceptance: prices stored as `BigInt` minor units; no float appears in price code; all API/props money is `{ amount: string, currency }`.
- [ ] Acceptance: a product cannot be ordered without a valid price for the selected cycle and currency.
- [ ] Acceptance: PKR is base; USD display/conversion uses the admin-managed rate setting, with Vitest coverage for half-up conversion and missing-rate errors.
- [ ] Acceptance: config option adjustments are computed by `packages/core` and covered by Vitest; admin CRUD is permission-gated (`catalogue.manage`).

### M3 — Orders and services

- [ ] Scope: orders, order items, services, client ordering, admin accept/reject, service creation on acceptance, service status actions.
- [ ] Acceptance: orders store a price/tax snapshot; later catalogue or tax changes do not mutate it.
- [ ] Acceptance: accepting an order creates exactly one service even on retry.
- [ ] Acceptance: all service transitions pass the state machine and write audit entries.
- [ ] Acceptance: Playwright proves a client cannot read another client's order or service.

### M4 — Billing engine and tax

- [ ] Scope: invoice generation, invoice state machine, effective-dated tax rules, credits, coupons, proration, month-end helpers, invoice numbering.
- [ ] Acceptance: tax rules are data only, exclusive by default, selected by effective-from date; no rate literal exists in code.
- [ ] Acceptance: renewals are generated **7 days before due** by default, from an admin setting; duplicate generation returns the existing invoice.
- [ ] Acceptance: tax tests cover exclusive rounding, zero rate, multiple rules, and effective-date boundaries.
- [ ] Acceptance: proration tests cover mid-cycle upgrade/downgrade, 31 Jan + 1 month, and 29 Feb leap year.
- [ ] Acceptance: credits/coupons reduce balance exactly once; overpayment creates a credit; every invoice state change is audited.

### M5 — Manual Bank Transfer and stub gateway

- [ ] Scope: `PaymentGateway` port, Manual Bank Transfer gateway, stub gateway, proof upload + submit, approval/rejection queue, fraud checks, transaction posting.
- [ ] Acceptance: client can submit proof only for an invoice they own that is `UNPAID`/`OVERDUE`, with a unique bank reference and amount matching the invoice.
- [ ] Acceptance: duplicate file hash is detected and flagged to billing staff before approval.
- [ ] Acceptance: approval posts a transaction and updates the invoice exactly once; double approval is rejected.
- [ ] Acceptance: 4-business-hour SLA is tracked from submission; email alerts go to billing staff at submission and on SLA breach; fallback approver is notified on breach.
- [ ] Acceptance: rejection requires a reason, notifies the client, and posts no money.
- [ ] Acceptance: uploaded files are private, type/size validated, hash-recorded, and never served from a public path.
- [ ] Acceptance: `packages/core` imports only the port; a test drives a checkout through the stub gateway to prove interface conformance.

### M6 — Provisioning module framework and one sample module

- [ ] Scope: `ProvisioningModule` port, registry, module configs, an internal/manual module that records provisioning state for staff completion.
- [ ] Acceptance: a service can be assigned to a module without changing `packages/core`.
- [ ] Acceptance: provision, suspend, unsuspend, terminate, and status-sync call the interface only.
- [ ] Acceptance: module credentials are encrypted at rest and never logged.
- [ ] Acceptance: every module action is audited and idempotent by service + action + request key.
- [ ] Acceptance: a second dummy module can be registered by adding a package only.

### M7 — Support desk, KB and announcements

- [ ] Scope: departments, tickets, public/internal messages, assignment, KB, announcements, email templates, notification centre.
- [ ] Acceptance: clients see only PUBLIC messages; internal notes never leak via API, UI, or email.
- [ ] Acceptance: support staff act only within assigned departments.
- [ ] Acceptance: ticket state changes audited; new-ticket/new-reply notifications generated once.
- [ ] Acceptance: KB and announcements respect published state and UTC dates.

### M8 — Worker and automation

- [ ] Scope: BullMQ queues in `apps/worker`, Redis, job registry, scheduling, retry/backoff, job runs, webhook intake, reminders, overdue, suspend, terminate.
- [ ] Acceptance: renewal generation at −7 days, reminders at −3/+1/+3/+7, suspension at +7, and termination at +30 are all read from settings; changing a setting changes behaviour without a code change.
- [ ] Acceptance: every job declares an idempotency key; running twice creates no duplicate invoice, email, or state change.
- [ ] Acceptance: failed jobs retry with exponential backoff and appear in the admin job-runs screen.
- [ ] Acceptance: webhooks are signature-verified, timestamp-checked, and replay-protected.
- [ ] Acceptance: overdue math uses `packages/core/dates`, tested for month-end and leap years; web and worker boot from Docker Compose.

### M9 — Hardening and launch readiness

- [ ] Scope: rate limiting, 2FA enforcement, impersonation safeguards, secret rotation runbook, audit retention, backups, observability, load/smoke tests, runbook, security review.
- [ ] Acceptance: rate limits block brute-force login and repeated proof-upload abuse.
- [ ] Acceptance: impersonation requires reason, expires, shows a persistent banner, and is fully audited.
- [ ] Acceptance: money serialization rule and no-raw-number rule are green in CI.
- [ ] Acceptance: restored backup passes a documented restore drill.
- [ ] Acceptance: Playwright covers the full client journey: register → order → invoice → proof → approval → service → ticket.
- [ ] Acceptance: no P0 defect remains; all P1 items are done or explicitly deferred by the owner.

---

## 8. Risks

| ID | Risk | Impact | Mitigation |
|---|---|---|---|
| R1 | Minor-unit or serialization mistakes leaking into UI/API | High | `Money` value object in core; `{ amount: string, currency }` at every boundary; CI rule against raw number money; Vitest for arithmetic. |
| R2 | Manual Bank Transfer approval bottleneck and fraud | High | 4-business-hour SLA, email alerts, fallback approver, unique reference, amount match, duplicate file hash, audit trail. Still needs SLA calendar and reference format decisions. |
| R3 | Tax configuration wrong | High | Rates are data with effective-from dates and exclusive default; mechanism is tested, but values and compounding behaviour must be confirmed by the owner. |
| R4 | Proration/date edge cases | Medium | All date math isolated in `packages/core/dates` with month-end/leap-year tests; no ad-hoc date code elsewhere. |
| R5 | Module/gateway leakage into core | Medium | Interface-only dependencies; CI check that `packages/core` has no concrete imports. |
| R6 | Better Auth + Prisma schema drift | Medium | Auth tables owned by Prisma migrations; one source of truth; CI migration check. |
| R7 | Redis/BullMQ operational failure | Medium | Job-run history, retry/backoff, alerts, and manual re-run from admin. |
| R8 | shadcn/ui + React 19 compatibility | Low/Medium | Pin component versions; verify each component on adoption; avoid unmaintained primitives. |
| R9 | Email deliverability/SMTP unknown | Medium | Confirm provider at M7; queue outbound mail so failures do not block billing. |
| R10 | Scope creep into cPanel/registrar during v1 | Medium | Interfaces and design notes only; no concrete module until v2/v3 are approved as build milestones. |
| R11 | Admin-managed FX rate stale or wrong | Medium | Rate is a single audited setting with editor permission; invoices snapshot the effective rate; define update cadence and source. |

---

## 9. Open questions

Remaining owner inputs after the 2026-11-21 decisions. Topics already decided — ORM/money shape and serialization, Manual Bank Transfer plus stub gateway, PKR/USD with an admin FX setting, approval SLA/fraud checks, automation thresholds, five billing cycles, exclusive effective-dated tax as data, and legacy scope — have been removed.

1. **Product and pricing data:** labelled demo catalogue data for M2, or will the owner supply the real product list and prices first?
2. **Client currency selection:** with PKR as base and USD available, may the client choose the transaction currency, is it fixed per client, and is PKR always the default?
3. **Exchange rate operations:** update cadence, source of truth, and whether the invoice-issue snapshot is approved. Admin editing is already decided.
4. **Bank details:** which account(s), title, account/IBAN, branch, and which currencies does each accept?
5. **Bank reference format:** what format must the unique reference follow, and is it client-entered or system-generated?
6. **Duplicate file-hash response:** block submission outright or flag for manual review, and match per client or globally? Detection itself is already decided.
7. **Fallback approver activation:** which users receive breach alerts, and what is the escalation chain? The fallback role is already decided.
8. **Business-hour calendar:** timezone and holiday calendar for the 4-business-hour SLA. The 4-hour target is already decided.
9. **Proof files:** allowed MIME types, max size, retention period, who may view proofs, and is malware scanning required at launch?
10. **Invoice numbering:** required format, and whether numbering may be backdated or must be gapless.
11. **SMTP provider:** provider, credentials, and sender identity shown to clients.
12. **Impersonation:** read-only or full action with a banner, and who is allowed?
13. **Tax application details:** line-level versus single rounded invoice total, compounding, and the actual rate/name/effective-date values. The mechanism is already decided.
14. **v1.1 local gateway:** JazzCash or Easypaisa, and is a sandbox available? The roadmap item is already decided.
15. **Backup and retention target:** how long are invoices, proofs, audit logs, job runs, and emitted mail retained?
16. **v2/v3 timing:** separate milestones after v1 launch, or planned immediately after M9?
