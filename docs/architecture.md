# LoxaMail Billing & Client Portal — Architecture

**Status:** Design only. No application code, migrations, or scaffolding are created by this document.
**Date:** 2026-11-21
**Decision update:** 2026-11-21 owner decisions applied to ORM/money, payments, currencies/FX, proof approval, automation, cycles, tax, and repository scope. The legacy app is out of scope; this is a new standalone repository.
**Schema re-check:** 2026-11-21 — consistent; see §4.9.
**Companion:** [`docs/prd.md`](prd.md). Features and milestones live there; this document defines how they are built.

---

## 1. Guiding principles

1. **Simple and proven.** One generic product/service model, one billing engine, one queue system. No service mesh, no event sourcing, no CQRS, no multi-tenancy.
2. **Core purity.** `packages/core` owns all business rules and depends only on TypeScript and its own port interfaces. It never imports Next.js, Prisma, Redis, a gateway, or a module.
3. **Thin edges.** Route handlers and server actions do exactly four things: Zod-parse input, authorize, call core, return a typed result. No business rules in `apps/web`.
4. **Product-agnostic by construction.** Hosting, domains, email, and future products are `products` + `services` + a module key. v2 and v3 require **zero core schema changes**.
5. **Money is integer minor units in a `Money` value object.** `bigint` amount plus explicit currency, serialized as `{ amount: string, currency }` at every boundary. No `number`, no `Decimal`, no floats in business logic.
6. **UTC everywhere.** Storage is `timestamptz`; all date math lives in `packages/core/dates` with tests.
7. **Idempotent by default.** Every state change, webhook, and job carries an idempotency key enforced by a unique DB constraint.
8. **Auditable.** Every money and service state change appends to `audit_logs`. Audit rows are never updated or deleted by the application.
9. **Secure by default.** No card data. Secrets encrypted at rest, server-only. Explicit role **and** ownership checks at every entry point.

---

## 2. Conventions used throughout this document

### 2.1 Money handling

**Value object.** `packages/core/money` owns the single `Money` type. All core calculations use it; no other money type exists.

```ts
type Currency = "PKR" | "USD";

// Internal representation (in-process only)
interface Money {
  readonly amount: bigint;   // signed integer minor units
  readonly currency: Currency;
}

// Boundary representation (server actions, route handlers, props, job payloads)
interface MoneyWire {
  amount: string;            // decimal string of minor units, e.g. "123450"
  currency: Currency;
}
```

- PKR minor unit = paisa (100 per rupee); USD minor unit = cent (100 per dollar). Scale is a constant in `packages/core/money`, never inferred at runtime.
- Arithmetic functions require both operands to have the same currency and throw otherwise. Mixed-currency work must first convert via the admin-managed FX setting (see below).
- Database columns for money are `BigInt`; a currency column is always stored beside every money column. Prisma maps `BigInt` to `BigInt` in PostgreSQL — no `Decimal`, `Float`, or `number`.

**Rounding policy.**

- Rounding is **half-up**, applied **once at the invoice line level**. Never round an intermediate tax or proration step and then re-round the result.
- Every division is integer division with an explicit helper (`roundHalfUpDiv(numerator: bigint, denominator: bigint): bigint`); there are no floating-point divisions in core.
- Tax: exclusive `tax = roundHalfUpDiv(base × rateBps, 10000)`; inclusive `tax = base − roundHalfUpDiv(base × 10000, 10000 + rateBps)`.
- Proration: `roundHalfUpDiv(price × usedDays, totalDays)`. Coupons: `roundHalfUpDiv(subtotal × valueBps, 10000)`.
- FX conversion: `pkrMinor = roundHalfUpDiv(usdMinor × rateMinor, 10000)`, where `rateMinor` is the admin-supplied rate expressed as PKR minor units per 1 USD major unit scaled by 10,000. The rate value itself is owner-supplied data; no example rate is assumed here.
- Tax is **exclusive by default**; rates and effective dates are data in `tax_rules`, never literals in code.

**Serialization rules.**

- At every boundary — server actions, route handlers, component props, worker job payloads, webhook payloads, and admin UI forms — money is serialized as `{ amount: string, currency }` with `amount` a signed decimal string of **minor units** (example: PKR 1,234.50 → `{ amount: "123450", currency: "PKR" }`).
- A Zod schema `MoneyWireSchema` validates this shape; all boundary parsers use it. Raw numbers, numeric strings with decimal points, `Decimal`, and preformatted display strings are rejected.
- Only `packages/core/money` converts between `Money` and `MoneyWire`, and only `apps/web` formats for display (including currency symbol and locale). Core never returns a formatted string.
- Round-tripping is exact: `fromWire(toWire(money)) === money`.
- **CI/lint rule:** any `number`-typed value used in a money context, any money field named without a currency companion, and any boundary payload not matching `{ amount: string, currency }` fails the build. Tests assert rejection of `1234.5`, `1234.50` as a string, and `{ amount: 123450, currency: "PKR" }`.

**Exchange rate setting.**

- PKR is the base currency. USD uses a single admin-managed rate stored in `settings` under `fx.rate.USD_PKR` as data (JSON string, not a float), editable only with `settings.manage`, and audited on change.
- There is no live FX feed in v1. If a rate is missing, USD operations fail with a typed `MissingExchangeRate` error rather than silently defaulting to 1.
- Invoices snapshot the rate used at issue time so historical totals never change when the rate is updated.

### 2.2 Time

- All timestamp columns are `@db.Timestamptz(3)` and represent UTC instants.
- The display timezone is a user/company setting applied at the presentation boundary only.
- Billing dates (period start/end, due dates, next billing date) are computed **only** by `packages/core/dates`; no `new Date(...).setMonth(...)` or equivalent anywhere else.

### 2.3 Identifiers and JSON

- Primary keys are UUIDs (`@default(uuid()) @db.Uuid`) except `audit_logs.id`, which is a `BigInt` autoincrement for append-only ordering.
- Human-facing identifiers (invoice number, order number, ticket number, transaction reference) are separate unique string columns generated by a core service with a DB-unique guard.
- `Json` columns always have a Zod schema owned by the module or core feature that writes them. Unknown keys are stripped on read. They are never used to bypass the schema for core money fields.

### 2.4 Deliberate WHMCS non-copy (architecture level)

The PRD lists product-level non-copy items. At the architecture level we additionally reject: product-specific tables (`tblhosting`, `tbldomains`, `tblssl`), global `hooks.php`-style hook chains, module data as unvalidated key/value blobs, direct DB access from templates, a single `cron.php` doing unrelated work, and admin-only workflows for client actions. Their replacements are in §3, §4, §8, and §9.

---

## 3. Monorepo structure and package responsibilities

```
loxamail/
├─ apps/
│  ├─ web/                 Next.js App Router UI, route handlers, server actions
│  └─ worker/              BullMQ workers, schedulers, webhook consumers, health endpoint
├─ packages/
│  ├─ db/                  Prisma schema, migrations, generated client, repository implementations
│  ├─ core/                Domain types, ports, money, dates, state machines, billing engine
│  ├─ gateways/            PaymentGateway implementations (v1: Manual Bank Transfer + stub)
│  └─ modules/             ProvisioningModule implementations (v1: internal/manual module)
├─ docker-compose.yml      web, worker, postgres, redis (+ one-off migrate service)
└─ docs/                   PRD, architecture, runbooks
```

### 3.1 Responsibilities

| Package | Owns | Does NOT own |
|---|---|---|
| `apps/web` | Pages, layouts, shadcn/ui components, forms, thin route handlers/actions, auth session wiring, composition root registration of gateways/modules. | Pricing math, state transitions, tax, idempotency decisions, direct Prisma queries in handlers. |
| `apps/worker` | BullMQ queue definitions, repeatable job schedules, job handlers that call core, webhook intake verification, re-run UI support. | Business rules, HTTP business endpoints. |
| `packages/db` | Prisma schema, migrations, generated client, `UnitOfWork`/repository implementations, tenant-scoped query helpers, seed scripts. | Business decisions. No state machine or pricing logic. |
| `packages/core` | `Money`, Zod schemas for domain inputs, ports (`PaymentGateway`, `ProvisioningModule`, `UnitOfWork`, `SecretStore`, `Clock`), state machines, billing engine, tax, proration, credits, authorization contracts, audit event types, `dates`. | Framework code, infrastructure clients, concrete gateway/module imports, Next.js imports. |
| `packages/gateways` | Concrete gateways implementing the core port, their own config Zod schemas, webhook signature logic. | Core billing rules. |
| `packages/modules` | Concrete provisioning modules implementing the core port, their own metadata/config Zod schemas, v2 cPanel/WHM and v3 registrar packages added later. | Invoice or payment logic. |

### 3.2 Dependency rules (enforced in CI)

```
apps/web, apps/worker  →  core, db, gateways, modules
gateways, modules      →  core (ports only)
db                     →  core (port interfaces only)
core                   →  nothing outside core
```

CI checks:
- `packages/core` source contains no import of `next`, `@prisma/client`, `ioredis`, `bullmq`, `gateways`, or `modules`.
- `apps/web/**/route.ts` and all `actions.ts` files are linted against a rule that forbids direct `prisma.*` calls.
- **Money rule:** no raw `number` in a money context; all boundary money payloads are `{ amount: string, currency }` validated by `MoneyWireSchema`; no money column without a companion currency column.
- All packages compile under TypeScript `strict`.
- Vitest runs for `core`; Playwright runs for `web`.

### 3.3 Persistence boundary

Core services do not import Prisma. Instead `packages/core/ports` defines a small `UnitOfWork` port, for example:

```ts
interface UnitOfWork {
  invoices: InvoiceRepository;
  services: ServiceRepository;
  transactions: TransactionRepository;
  credits: CreditRepository;
  audit: AuditRepository;
  idempotency: IdempotencyRepository;
  commit(): Promise<void>;
  rollback(): Promise<void>;
}
```

`packages/db` implements it with a Prisma `$transaction`. Web and worker obtain a `UnitOfWork` from `packages/db` and pass it into core functions. This keeps the architecture testable with an in-memory fake in Vitest without importing a database.

---

## 4. Database schema (PostgreSQL + Prisma)

### 4.1 Schema conventions

- Shown as Prisma models for precision. Every model maps to one table with the same name.
- `id String @id @default(uuid()) @db.Uuid` unless noted.
- `createdAt DateTime @default(now()) @db.Timestamptz(3)` and `updatedAt DateTime @updatedAt @db.Timestamptz(3)` on mutable tables.
- Money columns are `BigInt` minor units and always accompanied by a `currency Currency` column (either on the same row or on the parent row referenced in the description). Values cross boundaries only as `{ amount: string, currency }` (§2.1).
- Foreign keys use explicit `@relation(fields: ..., references: ..., onDelete: ...)`:
  - `Cascade` only for owned child rows (`invoice_items`, `order_items`, `sessions`).
  - `Restrict` for money-bearing parents (`clients`, `invoices`, `transactions`, `products`) — no accidental deletion of financial history.
  - `SetNull` for optional actor links where history must survive user deletion.
- `@@unique` and `@@index` are stated explicitly. PostgreSQL allows multiple `NULL`s in a unique index, which is intentional for optional columns like `externalRef`.
- Email addresses are normalized to lowercase before write; the lowercase constraint is enforced by core + Zod, not by a DB expression index.

### 4.2 Identity, clients, contacts, staff roles and permissions

```prisma
enum UserStatus        { ACTIVE SUSPENDED DEACTIVATED }
enum ClientType        { COMPANY INDIVIDUAL }
enum ClientStatus      { ACTIVE SUSPENDED CLOSED }
enum MembershipStatus  { ACTIVE SUSPENDED INACTIVE }

model User {
  id            String    @id @default(uuid()) @db.Uuid
  name          String?   @db.VarChar(191)
  email         String    @unique @db.VarChar(320)
  emailVerified Boolean   @default(false)
  image         String?   @db.VarChar(512)
  status        UserStatus @default(ACTIVE)
  createdAt     DateTime  @default(now()) @db.Timestamptz(3)
  updatedAt     DateTime  @updatedAt @db.Timestamptz(3)
  sessions      Session[]
  accounts      Account[]
  memberships   ClientMembership[]
  staffRoles    StaffRoleAssignment[]
  departments   StaffDepartment[]
  @@index([status])
}

model Session {
  id        String   @id @default(uuid()) @db.Uuid
  userId    String   @db.Uuid
  token     String   @unique @db.VarChar(255)
  expiresAt DateTime @db.Timestamptz(3)
  ipAddress String?  @db.VarChar(64)
  userAgent String?  @db.VarChar(512)
  createdAt DateTime @default(now()) @db.Timestamptz(3)
  updatedAt DateTime @updatedAt @db.Timestamptz(3)
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  @@index([userId])
  @@index([expiresAt])
}

model Account {
  id                String   @id @default(uuid()) @db.Uuid
  userId            String   @db.Uuid
  accountId         String   @db.VarChar(191)
  providerId        String   @db.VarChar(191)
  providerAccountId String   @db.VarChar(191)
  passwordHash      String?  @db.Text
  accessToken       String?  @db.Text
  refreshToken      String?  @db.Text
  expiresAt         DateTime? @db.Timestamptz(3)
  tokenType         String?  @db.VarChar(64)
  scope             String?  @db.Text
  idToken           String?  @db.Text
  createdAt         DateTime @default(now()) @db.Timestamptz(3)
  updatedAt         DateTime @updatedAt @db.Timestamptz(3)
  user              User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  @@unique([providerId, providerAccountId])
  @@index([userId])
}

model Verification {
  id         String   @id @default(uuid()) @db.Uuid
  identifier String   @db.VarChar(320)
  value      String   @db.VarChar(512)
  expiresAt  DateTime @db.Timestamptz(3)
  createdAt  DateTime @default(now()) @db.Timestamptz(3)
  updatedAt  DateTime @updatedAt @db.Timestamptz(3)
  @@index([identifier])
}

model Client {
  id          String       @id @default(uuid()) @db.Uuid
  type        ClientType
  displayName String       @db.VarChar(191)
  status      ClientStatus @default(ACTIVE)
  currency    Currency     @default(PKR)
  notes       String?      @db.Text
  createdAt   DateTime     @default(now()) @db.Timestamptz(3)
  updatedAt   DateTime     @updatedAt @db.Timestamptz(3)
  memberships ClientMembership[]
  contacts    Contact[]
  orders      Order[]
  services    Service[]
  invoices    Invoice[]
  tickets     Ticket[]
  @@index([status])
  @@index([displayName])
}

model ClientMembership {
  id        String           @id @default(uuid()) @db.Uuid
  userId    String           @db.Uuid
  clientId  String           @db.Uuid
  roleKey   String?          @db.VarChar(64)   // client-side role: OWNER / ADMIN / VIEWER
  status    MembershipStatus @default(ACTIVE)
  createdAt DateTime         @default(now()) @db.Timestamptz(3)
  updatedAt DateTime         @updatedAt @db.Timestamptz(3)
  user      User             @relation(fields: [userId], references: [id], onDelete: Cascade)
  client    Client           @relation(fields: [clientId], references: [id], onDelete: Restrict)
  @@unique([userId, clientId])
  @@index([clientId, status])
}

model Contact {
  id           String    @id @default(uuid()) @db.Uuid
  clientId     String    @db.Uuid
  userId       String?   @db.Uuid
  displayName  String    @db.VarChar(191)
  email        String?   @db.VarChar(320)
  phone        String?   @db.VarChar(50)
  addressLine1 String?   @db.VarChar(255)
  city         String?   @db.VarChar(100)
  country      String    @default("PK") @db.VarChar(2)
  isPrimary    Boolean   @default(false)
  createdAt    DateTime  @default(now()) @db.Timestamptz(3)
  updatedAt    DateTime  @updatedAt @db.Timestamptz(3)
  client       Client    @relation(fields: [clientId], references: [id], onDelete: Restrict)
  user         User?     @relation(fields: [userId], references: [id], onDelete: SetNull)
  @@unique([clientId, email])
  @@index([clientId])
}

model StaffRole {
  id          String   @id @default(uuid()) @db.Uuid
  key         String   @unique @db.VarChar(64)
  name        String   @db.VarChar(191)
  description String?  @db.Text
  isSystem    Boolean  @default(false)
  createdAt   DateTime @default(now()) @db.Timestamptz(3)
  updatedAt   DateTime @updatedAt @db.Timestamptz(3)
  assignments StaffRoleAssignment[]
  permissions RolePermission[]
  departments StaffDepartment[]
}

model Permission {
  id          String   @id @default(uuid()) @db.Uuid
  key         String   @unique @db.VarChar(96)   // e.g. "payments.approve"
  description String?  @db.Text
  roles       RolePermission[]
}

model RolePermission {
  id           String     @id @default(uuid()) @db.Uuid
  roleId       String     @db.Uuid
  permissionId String     @db.Uuid
  role         StaffRole  @relation(fields: [roleId], references: [id], onDelete: Cascade)
  permission   Permission @relation(fields: [permissionId], references: [id], onDelete: Cascade)
  @@unique([roleId, permissionId])
  @@index([permissionId])
}

model StaffRoleAssignment {
  id     String    @id @default(uuid()) @db.Uuid
  userId String    @db.Uuid
  roleId String    @db.Uuid
  user   User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  role   StaffRole @relation(fields: [roleId], references: [id], onDelete: Restrict)
  @@unique([userId, roleId])
  @@index([roleId])
}

model StaffDepartment {
  id           String     @id @default(uuid()) @db.Uuid
  userId       String     @db.Uuid
  departmentId String     @db.Uuid
  canManage    Boolean    @default(false)
  user         User       @relation(fields: [userId], references: [id], onDelete: Cascade)
  department   Department @relation(fields: [departmentId], references: [id], onDelete: Cascade)
  @@unique([userId, departmentId])
  @@index([departmentId])
}

model ImpersonationSession {
  id                String    @id @default(uuid()) @db.Uuid
  adminUserId       String    @db.Uuid
  clientId          String    @db.Uuid
  reason            String    @db.Text
  startedAt         DateTime  @default(now()) @db.Timestamptz(3)
  expiresAt         DateTime  @db.Timestamptz(3)
  endedAt           DateTime? @db.Timestamptz(3)
  revokedAt         DateTime? @db.Timestamptz(3)
  @@index([adminUserId, expiresAt])
  @@index([clientId])
}
```

Notes:
- Better Auth owns `users`, `sessions`, `accounts`, `verifications`. Prisma migrations are the single source of truth for these tables.
- A user is a client user, a staff user, or both — determined by the presence of `client_memberships` / `staff_role_assignments`, never by a mutable `is_admin` flag.

### 4.3 Product groups, products, pricing and config options

```prisma
enum BillingCycleUnit  { MONTH YEAR }
enum ProductBillingMode { RECURRING ONE_TIME }
enum ProductType       { GENERIC HOSTING DOMAIN EMAIL SERVICE }  // display/sort only

model ProductGroup {
  id          String    @id @default(uuid()) @db.Uuid
  name        String    @db.VarChar(191)
  slug        String    @unique @db.VarChar(191)
  description String?   @db.Text
  sortOrder   Int       @default(0)
  isPublic    Boolean   @default(true)
  createdAt   DateTime  @default(now()) @db.Timestamptz(3)
  updatedAt   DateTime  @updatedAt @db.Timestamptz(3)
  products    Product[]
}

model Product {
  id          String               @id @default(uuid()) @db.Uuid
  groupId     String               @db.Uuid
  key         String?              @unique @db.VarChar(64)
  name        String               @db.VarChar(191)
  description String?              @db.Text
  type        ProductType          @default(GENERIC)
  billingMode ProductBillingMode   @default(RECURRING)
  moduleKey   String?              @db.VarChar(64)   // registry key; NULL = manual fulfilment
  isPublic    Boolean              @default(true)
  isActive    Boolean              @default(true)
  createdAt   DateTime             @default(now()) @db.Timestamptz(3)
  updatedAt   DateTime             @updatedAt @db.Timestamptz(3)
  group       ProductGroup         @relation(fields: [groupId], references: [id], onDelete: Restrict)
  prices      ProductPrice[]
  configGroups ProductConfigGroup[]
  taxRules    ProductTaxRule[]
  @@index([groupId, isActive])
  @@index([moduleKey])
}

model ProductPrice {
  id           String          @id @default(uuid()) @db.Uuid
  productId    String          @db.Uuid
  cycleUnit    BillingCycleUnit
  cycleCount   Int
  currency     Currency
  amountMinor  BigInt
  setupFeeMinor BigInt         @default(0)
  isActive     Boolean         @default(true)
  createdAt    DateTime        @default(now()) @db.Timestamptz(3)
  updatedAt    DateTime        @updatedAt @db.Timestamptz(3)
  product      Product         @relation(fields: [productId], references: [id], onDelete: Cascade)
  @@unique([productId, cycleUnit, cycleCount, currency])
  @@index([productId, isActive])
}

model ConfigOptionGroup {
  id        String   @id @default(uuid()) @db.Uuid
  key       String   @unique @db.VarChar(64)
  name      String   @db.VarChar(191)
  minSelections Int  @default(0)
  maxSelections Int?
  createdAt DateTime @default(now()) @db.Timestamptz(3)
  updatedAt DateTime @updatedAt @db.Timestamptz(3)
  options   ConfigOption[]
  products  ProductConfigGroup[]
}

model ConfigOption {
  id        String   @id @default(uuid()) @db.Uuid
  groupId   String   @db.Uuid
  label     String   @db.VarChar(191)
  value     String   @db.VarChar(191)
  sortOrder Int      @default(0)
  isActive  Boolean  @default(true)
  createdAt DateTime @default(now()) @db.Timestamptz(3)
  group     ConfigOptionGroup @relation(fields: [groupId], references: [id], onDelete: Cascade)
  prices    ConfigOptionPrice[]
  @@unique([groupId, value])
  @@index([groupId])
}

model ConfigOptionPrice {
  id           String          @id @default(uuid()) @db.Uuid
  optionId     String          @db.Uuid
  cycleUnit    BillingCycleUnit
  cycleCount   Int
  currency     Currency
  amountMinor  BigInt
  option       ConfigOption    @relation(fields: [optionId], references: [id], onDelete: Cascade)
  @@unique([optionId, cycleUnit, cycleCount, currency])
}

model ProductConfigGroup {
  id        String   @id @default(uuid()) @db.Uuid
  productId String   @db.Uuid
  groupId   String   @db.Uuid
  isRequired Boolean @default(true)
  sortOrder Int      @default(0)
  product   Product  @relation(fields: [productId], references: [id], onDelete: Cascade)
  group     ConfigOptionGroup @relation(fields: [groupId], references: [id], onDelete: Restrict)
  @@unique([productId, groupId])
}

model TaxRule {
  id            String   @id @default(uuid()) @db.Uuid
  name          String   @db.VarChar(191)
  rateBps       Int                       // basis points: 1750 = 17.50%
  inclusive     Boolean  @default(false)
  effectiveFrom DateTime @db.Timestamptz(3)
  effectiveTo   DateTime? @db.Timestamptz(3)
  isActive      Boolean  @default(true)
  createdAt     DateTime @default(now()) @db.Timestamptz(3)
  updatedAt     DateTime @updatedAt @db.Timestamptz(3)
  products      ProductTaxRule[]
  @@index([effectiveFrom, isActive])
}

model ProductTaxRule {
  id         String   @id @default(uuid()) @db.Uuid
  productId  String   @db.Uuid
  taxRuleId  String   @db.Uuid
  priority   Int      @default(0)
  product    Product  @relation(fields: [productId], references: [id], onDelete: Cascade)
  taxRule    TaxRule  @relation(fields: [taxRuleId], references: [id], onDelete: Restrict)
  @@unique([productId, taxRuleId])
  @@index([productId, priority])
}
```

Notes:
- Billing cycles are stored as `(cycleUnit, cycleCount)`, not a closed DB enum. The v1 catalogue allow-list is exactly **monthly, quarterly, semi-annual, annual, biennial** — `(MONTH,1)`, `(MONTH,3)`, `(MONTH,6)`, `(YEAR,1)`, `(YEAR,2)` — validated in `packages/core`. Keeping `(unit, count)` lets v3 add other domain terms without a migration.
- `Product.type` is descriptive only. It never branches billing logic.
- `TaxRule.rateBps`, `inclusive`, `effectiveFrom`/`effectiveTo`, and `isActive` are **data supplied by the owner**. `inclusive` defaults to `false` (exclusive by default). No tax rate, effective date, or billing-cycle threshold is a literal in code.
- Prices are immutable per `(product, cycle, currency, active)`; changing a price creates a new row or updates in place with an audit entry. Existing orders/invoices keep their own snapshots.

### 4.4 Orders, order items, services and coupons

```prisma
enum OrderStatus { PENDING ACCEPTED REJECTED CANCELLED }

model Order {
  id            String       @id @default(uuid()) @db.Uuid
  orderNumber   String       @unique @db.VarChar(64)
  clientId      String       @db.Uuid
  userId        String       @db.Uuid
  status        OrderStatus  @default(PENDING)
  currency      Currency
  subtotalMinor BigInt
  discountMinor BigInt       @default(0)
  taxMinor      BigInt       @default(0)
  totalMinor    BigInt
  couponId      String?      @db.Uuid
  notes         String?      @db.Text
  createdAt     DateTime     @default(now()) @db.Timestamptz(3)
  updatedAt     DateTime     @updatedAt @db.Timestamptz(3)
  client        Client       @relation(fields: [clientId], references: [id], onDelete: Restrict)
  user          User         @relation(fields: [userId], references: [id], onDelete: SetNull)
  items         OrderItem[]
  invoice       Invoice?
  @@index([clientId, createdAt])
  @@index([status])
}

model OrderItem {
  id                 String   @id @default(uuid()) @db.Uuid
  orderId            String   @db.Uuid
  productId          String   @db.Uuid
  productNameSnapshot String  @db.VarChar(191)
  moduleKeySnapshot  String?  @db.VarChar(64)
  cycleUnit          BillingCycleUnit
  cycleCount         Int
  quantity           Int      @default(1)
  unitPriceMinor     BigInt
  setupFeeMinor      BigInt   @default(0)
  discountMinor      BigInt   @default(0)
  taxRateBpsSnapshot Int
  taxAmountMinor     BigInt
  taxInclusive       Boolean
  lineTotalMinor     BigInt
  createdAt          DateTime @default(now()) @db.Timestamptz(3)
  order              Order    @relation(fields: [orderId], references: [id], onDelete: Cascade)
  product            Product  @relation(fields: [productId], references: [id], onDelete: Restrict)
  configs            OrderItemConfig[]
  service            Service?
  @@index([orderId])
}

model OrderItemConfig {
  id                 String   @id @default(uuid()) @db.Uuid
  orderItemId        String   @db.Uuid
  groupKey           String   @db.VarChar(64)
  optionKey          String   @db.VarChar(191)
  optionLabelSnapshot String  @db.VarChar(191)
  currency           Currency
  amountMinor        BigInt
  item               OrderItem @relation(fields: [orderItemId], references: [id], onDelete: Cascade)
  @@index([orderItemId])
}

enum ServiceStatus { PENDING ACTIVE SUSPENDED TERMINATED CANCELLED FAILED }

model Service {
  id             String       @id @default(uuid()) @db.Uuid
  clientId       String       @db.Uuid
  orderItemId    String?      @db.Uuid
  productId      String       @db.Uuid
  moduleKey      String?      @db.VarChar(64)
  externalRef    String?      @db.VarChar(191)
  status         ServiceStatus @default(PENDING)
  cycleUnit      BillingCycleUnit
  cycleCount     Int
  currency       Currency
  priceMinor     BigInt
  activatedAt    DateTime?    @db.Timestamptz(3)
  nextBillingAt  DateTime?    @db.Timestamptz(3)
  suspendedAt    DateTime?    @db.Timestamptz(3)
  terminatedAt   DateTime?    @db.Timestamptz(3)
  cancelledAt    DateTime?    @db.Timestamptz(3)
  metadata       Json         @default("{}")   // module-owned Zod schema; no billing fields here
  createdAt      DateTime     @default(now()) @db.Timestamptz(3)
  updatedAt      DateTime     @updatedAt @db.Timestamptz(3)
  client         Client       @relation(fields: [clientId], references: [id], onDelete: Restrict)
  product        Product      @relation(fields: [productId], references: [id], onDelete: Restrict)
  orderItem      OrderItem?   @relation(fields: [orderItemId], references: [id], onDelete: SetNull)
  configValues   ServiceConfigValue[]
  invoices       Invoice[]
  @@unique([moduleKey, externalRef])
  @@index([clientId, status])
  @@index([status, nextBillingAt])
}

model ServiceConfigValue {
  id          String   @id @default(uuid()) @db.Uuid
  serviceId   String   @db.Uuid
  groupKey    String   @db.VarChar(64)
  optionKey   String   @db.VarChar(191)
  valueSnapshot String? @db.VarChar(191)
  currency    Currency?
  amountMinor BigInt?
  service     Service  @relation(fields: [serviceId], references: [id], onDelete: Cascade)
  @@index([serviceId])
}

enum CouponKind { PERCENT FIXED }

model Coupon {
  id            String     @id @default(uuid()) @db.Uuid
  code          String     @unique @db.VarChar(64)
  description   String?    @db.Text
  kind          CouponKind
  valueBps      Int?
  amountMinor   BigInt?
  currency      Currency?
  maxRedemptions Int?
  redeemedCount Int        @default(0)
  validFrom     DateTime   @db.Timestamptz(3)
  validTo       DateTime?  @db.Timestamptz(3)
  isActive      Boolean    @default(true)
  createdAt     DateTime   @default(now()) @db.Timestamptz(3)
  updatedAt     DateTime   @updatedAt @db.Timestamptz(3)
  @@index([isActive, validFrom])
}

model CouponRedemption {
  id            String   @id @default(uuid()) @db.Uuid
  couponId      String   @db.Uuid
  orderId       String   @db.Uuid
  clientId      String   @db.Uuid
  discountMinor BigInt
  currency      Currency
  createdAt     DateTime @default(now()) @db.Timestamptz(3)
  @@unique([couponId, orderId])
  @@index([clientId])
}
```

### 4.5 Invoices, transactions, credits and payment proofs

```prisma
enum InvoiceKind { ORDER RENEWAL MANUAL }
enum InvoiceStatus { DRAFT UNPAID PAID OVERDUE CANCELLED REFUNDED }
enum TransactionKind { PAYMENT REFUND }
enum TransactionStatus { SUBMITTED APPROVED REJECTED REFUNDED }
enum CreditKind { OVERPAYMENT REFUND GOODWILL ADJUSTMENT }

model Invoice {
  id                 String        @id @default(uuid()) @db.Uuid
  number             String        @unique @db.VarChar(64)
  clientId           String        @db.Uuid
  orderId            String?       @db.Uuid
  serviceId          String?       @db.Uuid
  kind               InvoiceKind
  status             InvoiceStatus @default(DRAFT)
  currency           Currency
  issueAt            DateTime?     @db.Timestamptz(3)
  dueAt              DateTime?     @db.Timestamptz(3)
  periodStart        DateTime?     @db.Timestamptz(3)
  periodEnd          DateTime?     @db.Timestamptz(3)
  subtotalMinor      BigInt        @default(0)
  discountMinor      BigInt        @default(0)
  taxMinor           BigInt        @default(0)
  creditAppliedMinor BigInt        @default(0)
  totalMinor         BigInt        @default(0)
  amountPaidMinor    BigInt        @default(0)
  balanceMinor       BigInt        @default(0)
  idempotencyKey     String?       @unique @db.VarChar(191)
  notes              String?       @db.Text
  createdAt          DateTime      @default(now()) @db.Timestamptz(3)
  updatedAt          DateTime      @updatedAt @db.Timestamptz(3)
  client             Client        @relation(fields: [clientId], references: [id], onDelete: Restrict)
  order              Order?        @relation(fields: [orderId], references: [id], onDelete: SetNull)
  service            Service?      @relation(fields: [serviceId], references: [id], onDelete: SetNull)
  items              InvoiceItem[]
  transactions       Transaction[]
  creditApplications CreditApplication[]
  @@unique([kind, serviceId, periodStart])   // blocks duplicate renewals
  @@index([clientId, status])
  @@index([status, dueAt])
  @@index([serviceId, periodStart])
}

model InvoiceItem {
  id             String   @id @default(uuid()) @db.Uuid
  invoiceId      String   @db.Uuid
  description    String   @db.VarChar(255)
  quantity       Int      @default(1)
  unitPriceMinor BigInt
  amountMinor    BigInt
  taxRuleName    String?  @db.VarChar(191)
  taxRateBps     Int?
  taxInclusive   Boolean  @default(false)
  taxAmountMinor BigInt   @default(0)
  metadata       Json?
  invoice        Invoice  @relation(fields: [invoiceId], references: [id], onDelete: Cascade)
  @@index([invoiceId])
}

model Transaction {
  id               String            @id @default(uuid()) @db.Uuid
  reference        String            @unique @db.VarChar(64)
  invoiceId        String            @db.Uuid
  clientId         String            @db.Uuid
  gatewayKey       String            @db.VarChar(64)
  kind             TransactionKind
  status           TransactionStatus @default(SUBMITTED)
  amountMinor      BigInt
  currency         Currency
  feeMinor         BigInt            @default(0)
  externalRef      String?           @db.VarChar(191)
  bankReference    String?           @db.VarChar(191)   // client-entered unique payment reference (fraud check)
  idempotencyKey   String            @unique @db.VarChar(191)
  submittedAt      DateTime          @default(now()) @db.Timestamptz(3)
  resolvedAt       DateTime?         @db.Timestamptz(3)
  resolvedByUserId String?           @db.Uuid
  rejectionReason  String?           @db.Text
  metadata         Json?
  createdAt        DateTime          @default(now()) @db.Timestamptz(3)
  updatedAt        DateTime          @updatedAt @db.Timestamptz(3)
  invoice          Invoice           @relation(fields: [invoiceId], references: [id], onDelete: Restrict)
  client           Client            @relation(fields: [clientId], references: [id], onDelete: Restrict)
  proofs           PaymentProof[]
  @@index([invoiceId, status])
  @@index([status, submittedAt])
  @@index([clientId, createdAt])
  @@unique([bankReference])          // no two proofs may use the same reference
}

model PaymentProof {
  id               String   @id @default(uuid()) @db.Uuid
  transactionId    String   @db.Uuid
  uploadedByUserId String   @db.Uuid
  storageKey       String   @unique @db.VarChar(255)  // private storage key, not a URL
  originalFileName String   @db.VarChar(255)
  mimeType         String   @db.VarChar(100)
  sizeBytes        Int
  sha256           String   @db.VarChar(64)
  createdAt        DateTime @default(now()) @db.Timestamptz(3)
  transaction      Transaction @relation(fields: [transactionId], references: [id], onDelete: Restrict)
  @@index([transactionId])
  @@index([sha256])                  // duplicate file-hash detection
}

model Credit {
  id            String     @id @default(uuid()) @db.Uuid
  clientId      String     @db.Uuid
  currency      Currency
  amountMinor   BigInt
  remainingMinor BigInt
  kind          CreditKind
  reason        String     @db.Text
  reference     String?    @db.VarChar(191)
  expiresAt     DateTime?  @db.Timestamptz(3)
  createdAt     DateTime   @default(now()) @db.Timestamptz(3)
  applications  CreditApplication[]
  @@index([clientId, expiresAt])
}

model CreditApplication {
  id        String   @id @default(uuid()) @db.Uuid
  creditId  String   @db.Uuid
  invoiceId String   @db.Uuid
  amountMinor BigInt
  currency  Currency
  createdAt DateTime @default(now()) @db.Timestamptz(3)
  credit    Credit   @relation(fields: [creditId], references: [id], onDelete: Restrict)
  invoice   Invoice  @relation(fields: [invoiceId], references: [id], onDelete: Restrict)
  @@unique([creditId, invoiceId])
  @@index([invoiceId])
}
```

Notes:
- **Partial payment does not add a state.** An invoice stays `UNPAID`/`OVERDUE` with `amountPaidMinor > 0` and `balanceMinor > 0`; it becomes `PAID` only when `balanceMinor = 0`.
- `Invoice.balanceMinor` is derived and maintained by core on every transaction/credit/refund; a nightly reconciliation job verifies it against the sum of posted rows and alerts on mismatch.
- Issued invoices are snapshots: editing a product price or tax rule never changes an existing `invoice_items` row.
- **Fraud checks for Manual Bank Transfer** are enforced at submission and again at approval: `transactions.bankReference` is unique, `transactions.amountMinor` must equal the invoice's outstanding balance (minor units, same currency), and `payment_proofs.sha256` is checked against prior proofs via its index. A hash match flags the proof for review; it does not automatically approve or reject. Rejection requires a reason in `rejectionReason`.
- Invoice issue snapshots the FX rate used (when the invoice is in USD) into audit metadata so later rate changes do not alter historical totals.

### 4.6 Support desk, KB, announcements, email templates and notifications

```prisma
enum TicketStatus     { OPEN PENDING ANSWERED CLOSED }
enum TicketPriority   { LOW MEDIUM HIGH URGENT }
enum TicketMessageVisibility { PUBLIC INTERNAL SYSTEM }

model Department {
  id          String   @id @default(uuid()) @db.Uuid
  name        String   @db.VarChar(191)
  slug        String   @unique @db.VarChar(191)
  isActive    Boolean  @default(true)
  createdAt   DateTime @default(now()) @db.Timestamptz(3)
  updatedAt   DateTime @updatedAt @db.Timestamptz(3)
  tickets     Ticket[]
  scopes      StaffDepartment[]
}

model Ticket {
  id             String         @id @default(uuid()) @db.Uuid
  number         String         @unique @db.VarChar(64)
  clientId       String         @db.Uuid
  departmentId   String         @db.Uuid
  subject        String         @db.VarChar(255)
  priority       TicketPriority @default(MEDIUM)
  status         TicketStatus   @default(OPEN)
  assigneeUserId String?        @db.Uuid
  createdByUserId String?       @db.Uuid
  createdAt      DateTime       @default(now()) @db.Timestamptz(3)
  updatedAt      DateTime       @updatedAt @db.Timestamptz(3)
  closedAt       DateTime?      @db.Timestamptz(3)
  client         Client         @relation(fields: [clientId], references: [id], onDelete: Restrict)
  department     Department     @relation(fields: [departmentId], references: [id], onDelete: Restrict)
  messages       TicketMessage[]
  attachments    TicketAttachment[]
  @@index([clientId, status])
  @@index([departmentId, status])
  @@index([assigneeUserId, status])
}

model TicketMessage {
  id          String                 @id @default(uuid()) @db.Uuid
  ticketId    String                 @db.Uuid
  authorUserId String?               @db.Uuid
  visibility  TicketMessageVisibility @default(PUBLIC)
  body        String                 @db.Text
  isSystem    Boolean                @default(false)
  createdAt   DateTime               @default(now()) @db.Timestamptz(3)
  ticket      Ticket                 @relation(fields: [ticketId], references: [id], onDelete: Cascade)
  @@index([ticketId, createdAt, visibility])
}

model TicketAttachment {
  id               String   @id @default(uuid()) @db.Uuid
  ticketId         String   @db.Uuid
  messageId        String?  @db.Uuid
  storageKey       String   @unique @db.VarChar(255)
  originalFileName String   @db.VarChar(255)
  mimeType         String   @db.VarChar(100)
  sizeBytes        Int
  sha256           String   @db.VarChar(64)
  uploadedByUserId String   @db.Uuid
  createdAt        DateTime @default(now()) @db.Timestamptz(3)
  ticket           Ticket   @relation(fields: [ticketId], references: [id], onDelete: Cascade)
  @@index([ticketId])
}

model KbCategory {
  id          String   @id @default(uuid()) @db.Uuid
  name        String   @db.VarChar(191)
  slug        String   @unique @db.VarChar(191)
  sortOrder   Int      @default(0)
  isPublic    Boolean  @default(true)
  createdAt   DateTime @default(now()) @db.Timestamptz(3)
  updatedAt   DateTime @updatedAt @db.Timestamptz(3)
  articles    KbArticle[]
}

model KbArticle {
  id          String   @id @default(uuid()) @db.Uuid
  categoryId  String   @db.Uuid
  title       String   @db.VarChar(255)
  slug        String   @unique @db.VarChar(255)
  body        String   @db.Text
  isPublished Boolean  @default(false)
  publishedAt DateTime? @db.Timestamptz(3)
  viewCount   Int      @default(0)
  createdAt   DateTime @default(now()) @db.Timestamptz(3)
  updatedAt   DateTime @updatedAt @db.Timestamptz(3)
  category    KbCategory @relation(fields: [categoryId], references: [id], onDelete: Restrict)
  @@index([categoryId, isPublished])
}

model Announcement {
  id          String   @id @default(uuid()) @db.Uuid
  title       String   @db.VarChar(255)
  body        String   @db.Text
  isPublished Boolean  @default(false)
  publishedAt DateTime? @db.Timestamptz(3)
  authorUserId String?  @db.Uuid
  createdAt   DateTime @default(now()) @db.Timestamptz(3)
  updatedAt   DateTime @updatedAt @db.Timestamptz(3)
  @@index([isPublished, publishedAt])
}

model EmailTemplate {
  id          String   @id @default(uuid()) @db.Uuid
  code        String   @unique @db.VarChar(96)
  subject     String   @db.VarChar(255)
  bodyHtml    String   @db.Text
  bodyText    String   @db.Text
  description String?  @db.Text
  isActive    Boolean  @default(true)
  createdAt   DateTime @default(now()) @db.Timestamptz(3)
  updatedAt   DateTime @updatedAt @db.Timestamptz(3)
  versions    EmailTemplateVersion[]
}

model EmailTemplateVersion {
  id           String   @id @default(uuid()) @db.Uuid
  templateId   String   @db.Uuid
  subject      String   @db.VarChar(255)
  bodyHtml     String   @db.Text
  bodyText     String   @db.Text
  createdByUserId String @db.Uuid
  createdAt    DateTime @default(now()) @db.Timestamptz(3)
  template     EmailTemplate @relation(fields: [templateId], references: [id], onDelete: Cascade)
  @@index([templateId, createdAt])
}

model Notification {
  id         String   @id @default(uuid()) @db.Uuid
  userId     String   @db.Uuid
  kind       String   @db.VarChar(96)
  title      String   @db.VarChar(255)
  body       String?  @db.Text
  entityType String?  @db.VarChar(64)
  entityId   String?  @db.Uuid
  readAt     DateTime? @db.Timestamptz(3)
  createdAt  DateTime @default(now()) @db.Timestamptz(3)
  @@index([userId, readAt, createdAt])
}
```

### 4.7 System tables: audit, jobs, gateways, modules, settings, webhooks

```prisma
enum AuditActorType { USER SYSTEM GATEWAY MODULE }
enum JobStatus      { WAITING RUNNING SUCCEEDED FAILED DEAD }

model AuditLog {
  id                  BigInt   @id @default(autoincrement())
  occurredAt          DateTime @default(now()) @db.Timestamptz(3)
  actorType           AuditActorType
  actorId             String?  @db.VarChar(64)
  actorLabel          String?  @db.VarChar(191)
  action              String   @db.VarChar(128)
  entityType          String   @db.VarChar(64)
  entityId            String?  @db.VarChar(64)
  onBehalfOfClientId  String?  @db.Uuid
  before              Json?
  after               Json?
  metadata            Json?
  requestId           String?  @db.VarChar(64)
  ipAddress           String?  @db.VarChar(64)
  @@index([entityType, entityId, occurredAt])
  @@index([occurredAt])
  @@index([actorType, actorId])
  @@index([action, occurredAt])
  @@index([onBehalfOfClientId])
}

model JobRun {
  id             String    @id @default(uuid()) @db.Uuid
  jobName        String    @db.VarChar(128)
  queue          String    @db.VarChar(64)
  idempotencyKey String    @db.VarChar(191)
  status         JobStatus
  attempts       Int       @default(0)
  maxAttempts    Int
  payload        Json
  result         Json?
  error          String?   @db.Text
  startedAt      DateTime? @db.Timestamptz(3)
  finishedAt     DateTime? @db.Timestamptz(3)
  createdAt      DateTime  @default(now()) @db.Timestamptz(3)
  @@unique([jobName, idempotencyKey])
  @@index([status, createdAt])
  @@index([jobName, createdAt])
}

model IdempotencyKey {
  id          String   @id @default(uuid()) @db.Uuid
  scope       String   @db.VarChar(96)
  key         String   @db.VarChar(191)
  state       String   @db.VarChar(16)   // IN_PROGRESS | COMPLETED | FAILED
  result      Json?
  createdAt   DateTime @default(now()) @db.Timestamptz(3)
  completedAt DateTime? @db.Timestamptz(3)
  @@unique([scope, key])
  @@index([createdAt])
}

model GatewayConfig {
  id                 String   @id @default(uuid()) @db.Uuid
  gatewayKey         String   @unique @db.VarChar(64)
  displayName        String?  @db.VarChar(191)
  enabled            Boolean  @default(false)
  supportedCurrencies Json             // e.g. ["PKR"]
  configEncrypted    String   @db.Text  // AES-256-GCM payload; never plaintext
  configKeyVersion   Int      @default(1)
  createdAt          DateTime @default(now()) @db.Timestamptz(3)
  updatedAt          DateTime @updatedAt @db.Timestamptz(3)
}

model ModuleConfig {
  id                 String   @id @default(uuid()) @db.Uuid
  moduleKey          String   @unique @db.VarChar(64)
  displayName        String?  @db.VarChar(191)
  enabled            Boolean  @default(false)
  configEncrypted    String   @db.Text
  configKeyVersion   Int      @default(1)
  createdAt          DateTime @default(now()) @db.Timestamptz(3)
  updatedAt          DateTime @updatedAt @db.Timestamptz(3)
}

model WebhookEvent {
  id             String   @id @default(uuid()) @db.Uuid
  source         String   @db.VarChar(64)
  eventId        String   @db.VarChar(191)
  signatureValid Boolean  @default(false)
  payload        Json
  receivedAt     DateTime @default(now()) @db.Timestamptz(3)
  processedAt    DateTime? @db.Timestamptz(3)
  error          String?  @db.Text
  @@unique([source, eventId])
  @@index([source, receivedAt])
}

model Setting {
  id              String   @id @default(uuid()) @db.Uuid
  key             String   @unique @db.VarChar(128)
  valuePublic     Json?
  valueEncrypted  String?  @db.Text
  isSecret        Boolean  @default(false)
  description     String?  @db.Text
  updatedByUserId String?  @db.Uuid
  createdAt       DateTime @default(now()) @db.Timestamptz(3)
  updatedAt       DateTime @updatedAt @db.Timestamptz(3)
}
```

Notes:
- `audit_logs` is append-only at the application layer; the DB role used by web/worker gets `INSERT` and `SELECT` only on this table. No `UPDATE`/`DELETE`.
- `job_runs` is an observability record, not the queue itself. BullMQ/Redis holds the queue; Postgres holds the durable history.
- `idempotency_keys` is the shared guard used by core; `job_runs` has its own unique key for queue-level dedupe.
- Required `settings` keys (seeded with the agreed defaults, editable only with `settings.manage`, audited on change):
  - `fx.rate.USD_PKR` — admin-managed PKR↔USD rate (§2.1).
  - `billing.renewalLeadDays` — default `7`.
  - `billing.reminderOffsetDays` — default `[-3, 1, 3, 7]`.
  - `billing.autoSuspendOverdueDays` — default `7`.
  - `billing.autoTerminateOverdueDays` — default `30`.
  - `payments.proofApprovalSlaBusinessHours` — default `4`.
  - `payments.fallbackApproverRoleKey` — role used for SLA-breach escalation (§9.1).
  These are configuration data, not constants. A missing key is a typed configuration error, never an implicit fallback.
- v1 `gateway_configs` rows: `manual_bank_transfer` and `stub`. The stub exists only to prove the interface; the first real local gateway is the v1.1 roadmap item and adds a package plus a config row.
- There is deliberately **no** card, PAN, CVV, or token column anywhere in the schema.

### 4.8 Coverage checklist

| Required area | Table(s) |
|---|---|
| Users / auth | `users`, `sessions`, `accounts`, `verifications` |
| Clients / contacts | `clients`, `client_memberships`, `contacts` |
| Staff roles / permissions | `staff_roles`, `permissions`, `role_permissions`, `staff_role_assignments`, `staff_departments`, `impersonation_sessions` |
| Product groups / products / pricing | `product_groups`, `products`, `product_prices`, `tax_rules`, `product_tax_rules` |
| Config options | `config_option_groups`, `config_options`, `config_option_prices`, `product_config_groups` |
| Orders / order items | `orders`, `order_items`, `order_item_configs`, `coupons`, `coupon_redemptions` |
| Services | `services`, `service_config_values` |
| Invoices / items | `invoices`, `invoice_items` |
| Transactions / credits | `transactions`, `payment_proofs`, `credits`, `credit_applications` |
| Tax rules | `tax_rules`, `product_tax_rules` |
| Tickets / departments | `tickets`, `ticket_messages`, `ticket_attachments`, `departments`, `staff_departments` |
| KB / announcements | `kb_categories`, `kb_articles`, `announcements` |
| Email templates / notifications | `email_templates`, `email_template_versions`, `notifications` |
| Audit / jobs | `audit_logs`, `job_runs`, `idempotency_keys`, `webhook_events` |
| Gateway / module config / settings (FX rate + automation thresholds) | `gateway_configs`, `module_configs`, `settings` |

### 4.9 Schema consistency re-check against the confirmed decisions (2026-11-21)

| Decision | Schema / config impact | Enforced in | Status |
|---|---|---|---|
| Prisma ORM; money stored as `BigInt` minor units | `packages/db` Prisma schema; all `*Minor` columns are `BigInt` with a companion `Currency` column (§2.1). | §4.1, §2.1, CI money rule | Consistent. |
| `Money` value object in `packages/core`; `{ amount: string, currency }` at every boundary | No database column. Core type + `MoneyWireSchema` + serialization helper; boundary lint/CI rule. | §2.1, §3.2, §12 | Consistent. |
| Manual Bank Transfer only at launch + stub gateway | `gateway_configs` rows; `transactions.gatewayKey`. Stub adds no schema; v1.1 gateway adds no schema. | §4.7, §8.1, §8.3 | Consistent. |
| PKR base, USD, admin-managed exchange rate | `Currency` enum; `settings.fx.rate.USD_PKR`; FX rate used is snapshotted in audit metadata at invoice issue. No live-feed table. | §2.1, §4.5, §4.7 | Consistent. |
| 4-business-hour approval SLA, billing-staff email, fallback approver role; fraud checks | `settings.payments.proofApprovalSlaBusinessHours`, `settings.payments.fallbackApproverRoleKey`; `BILLING_FALLBACK` role; unique `transactions.bankReference`; indexed `payment_proofs.sha256`; amount-vs-invoice check in core; `rejectionReason` on rejection. | §4.5, §4.7, §9.1, §10.5 | Consistent. |
| Renewal −7, reminders −3/+1/+3/+7, suspend +7, terminate +30; all admin-configurable | `settings.billing.*` keys; no day count in code or schema enums; jobs read settings at run time. | §4.7, §6.3, §7 | Consistent after the updates in this revision. |
| Cycles: monthly, quarterly, semi-annual, annual, biennial | `(cycleUnit, cycleCount)` columns unchanged; five-value allow-list in core, not a DB enum. | §4.3 | Consistent. |
| Tax: configurable, exclusive by default, effective-from dates, rates as data | `tax_rules.rateBps`, `inclusive` (default false), `effectiveFrom`/`effectiveTo`; `product_tax_rules`; resolved values snapshotted in `invoice_items`. | §4.3, §6.2 | Consistent. |
| Legacy app out of scope; new standalone repository | No compatibility columns, legacy-ID fields, data-migration tables, or dual-write adapters in the schema; UUID keys everywhere. | §4.1, §11.3 | Consistent. |

**Re-check result:** consistent. Every confirmed decision maps to existing tables, settings, or core types; no business table or column needs to change. M0 intentionally adds only `HealthCheck` to the physical database. Open data values (rates, bank details, reference format, calendars) remain owner-supplied; see [Open questions](#open-questions).

---

## 5. State machines

Both machines are pure functions in `packages/core/state-machines`, called inside a `UnitOfWork`. An invalid transition throws a typed error; no handler may bypass them. Every successful transition writes an `audit_logs` row with before/after status and the actor.

### 5.1 Service states

States: `PENDING`, `ACTIVE`, `SUSPENDED`, `TERMINATED`, `CANCELLED`, `FAILED`.

| From | To | Trigger | Actor | Side effects |
|---|---|---|---|---|
| — | `PENDING` | Order accepted | Staff (`orders.accept`) or system on auto-accept setting | Create service from order item snapshot; enqueue `provisioning.provision`. |
| — | `PENDING` | Manual service creation | Staff (`services.manage`) | Enqueue provisioning if module bound. |
| `PENDING` | `ACTIVE` | Provision succeeded | Worker / module callback | Set `activatedAt`, compute `nextBillingAt` via `core/dates`; enqueue welcome email. |
| `PENDING` | `FAILED` | Provision failed after retries | Worker | Store failure reason in audit; alert staff. |
| `FAILED` | `PENDING` | Retry provisioning | Staff or worker retry policy | Clear failure; enqueue `provisioning.provision` with new key. |
| `FAILED` | `CANCELLED` | Staff cancels failed service | Staff (`services.manage`) | Set `cancelledAt`; void unused draft invoices. |
| `PENDING` | `CANCELLED` | Order rejected/cancelled before provisioning | Staff or client cancellation request approved | Set `cancelledAt`. |
| `ACTIVE` | `SUSPENDED` | Overdue threshold met (`billing.autoSuspendOverdueDays`, default 7) | Worker `billing.apply-suspension` | Set `suspendedAt`; call `module.suspend`; audit. |
| `ACTIVE` | `SUSPENDED` | Manual suspension | Staff (`services.manage`) | Requires reason. |
| `SUSPENDED` | `ACTIVE` | Debt cleared | Worker after transaction approval | Call `module.unsuspend`; clear `suspendedAt`; audit. |
| `SUSPENDED` | `ACTIVE` | Manual unsuspension | Staff (`services.manage`) | Requires reason. |
| `ACTIVE` | `CANCELLED` | Cancellation at end of term | Staff or approved client request | Set `cancelledAt`; no immediate refund. |
| `SUSPENDED` | `CANCELLED` | Staff cancels | Staff | Set `cancelledAt`. |
| `ACTIVE` | `TERMINATED` | Staff terminates immediately | Staff with `services.terminate` | Call `module.terminate`; set `terminatedAt`; no renewal. |
| `SUSPENDED` | `TERMINATED` | Staff terminates | Staff | As above. |
| `SUSPENDED` | `TERMINATED` | Termination threshold met (`billing.autoTerminateOverdueDays`, default 30) | Worker `billing.apply-termination` | Set `terminatedAt`; call `module.terminate`; no further renewals; audit. |

All day counts above come from `settings` (§4.7); changing a setting changes the trigger without a code change.

Forbidden examples: `FAILED → ACTIVE` (must re-enter `PENDING`), `TERMINATED → *`, `CANCELLED → *`, `SUSPENDED → FAILED`, any client-direct state change. Client "cancel" and "change plan" are **requests** that create a workflow item; a staff member or a policy job executes the transition.

### 5.2 Invoice states

States: `DRAFT`, `UNPAID`, `PAID`, `OVERDUE`, `CANCELLED`, `REFUNDED`.

| From | To | Trigger | Actor | Side effects |
|---|---|---|---|---|
| — | `DRAFT` | Renewal generation / order acceptance / manual creation | Worker or staff (`invoices.create`) | Create snapshot line items; set `idempotencyKey` for renewals. |
| `DRAFT` | `UNPAID` | Issue | Staff (`invoices.issue`) or worker auto-issue | Assign number, `issueAt`, `dueAt` from `core/dates`; send invoice email once. |
| `DRAFT` | `CANCELLED` | Void draft | Staff (`invoices.void`) with reason | No money impact. |
| `UNPAID` | `OVERDUE` | `dueAt` passed | Worker `billing.mark-overdue` | Set status; enqueue reminders at the configured offsets; start suspension and termination clocks from settings. |
| `UNPAID` | `PAID` | Balance reaches zero | Transaction approval (staff for manual gateway) or gateway webhook | Apply credits in fixed order; update `amountPaidMinor`/`balanceMinor`; enqueue `provisioning.unsuspend` if service suspended. |
| `OVERDUE` | `PAID` | Balance reaches zero | Same as above | As above. |
| `UNPAID` | `CANCELLED` | Void with reason | Staff (`invoices.void`) | Reject pending proofs for that invoice. |
| `OVERDUE` | `CANCELLED` | Void with reason | Staff | As above. |
| `PAID` | `REFUNDED` | Full refund recorded | Staff (`payments.refund`) | Create refund transaction; reverse credit applications if applicable; audit. |
| `PAID` | `PAID` | Partial refund | Staff | Status unchanged; refund transaction recorded; `amountPaidMinor` reduced. |

Forbidden examples: `DRAFT → PAID` (must be issued first), `CANCELLED → *`, `REFUNDED → *`, `OVERDUE → DRAFT`, `UNPAID → REFUNDED`, `PAID → UNPAID`. Refunds never delete the original payment transaction.

---

## 6. Billing engine design

All of this lives in `packages/core/billing`. It receives a `UnitOfWork`, a `Clock`, and validated inputs. It returns results; it never talks to HTTP or Redis directly.

### 6.1 Calculation pipeline (single source of truth)

Every payable document (order, renewal invoice, manual invoice) is computed by the same pure function:

```
1. Resolve price        → ProductPrice(product, cycleUnit, cycleCount, currency), must be active
2. Resolve options      → ConfigOptionPrice per selected option, same cycle + currency
3. Line subtotal        → (unitPrice + Σ optionAdjustments + setupFee) × quantity
4. Coupon discount      → PERCENT: roundHalfUpDiv(subtotal × valueBps, 10000)
                          FIXED:   min(amountMinor, subtotal)
5. Tax                  → per line, using TaxRule rows effective at the transaction date
6. Credits              → apply oldest-expiring credits first, capped at balance
7. Balance              → total - credits - amountPaid
```

Every intermediate value is `bigint`. `valueBps` and `rateBps` are integers. Division uses integer math with explicit half-up rounding helper in `core/money`.

### 6.2 Tax

- Exclusive tax: `tax = roundHalfUpDiv(taxableBase × rateBps, 10000)`; total = base + tax.
- Inclusive tax: `tax = base − roundHalfUpDiv(base × 10000, 10000 + rateBps)`; total = base.
- Multiple tax rules on one product are applied in `priority` order; each subsequent exclusive rule applies to the base **plus** previously computed exclusive taxes unless the rule is configured as non-compounding (a `Setting`, default compound = false for simple, predictable results).
- All rate values and effective dates are owner-supplied data in `tax_rules`; exclusive is the default (`inclusive = false`). No rate is hardcoded anywhere in code or seed data unless the owner has approved that dataset.
- A rule is selected by `effectiveFrom <= date < effectiveTo` and `isActive`. The resolved rule name, rate, and inclusive flag are snapshotted into `invoice_items`, so later rule changes never rewrite history.
- `taxMinor` on the invoice is the sum of line tax amounts. Rounding is per line, not per invoice.

### 6.3 Renewal generation

1. Worker job `billing.generate-renewals` reads `billing.renewalLeadDays` (default 7) from `settings` and scans `services` where `status = ACTIVE` and `nextBillingAt <= now + leadDays`. The renewal due date is `service.nextBillingAt`, so the invoice is created 7 days before it is due by default.
2. For each service: `periodStart = nextBillingAt`; `periodEnd = addCycles(periodStart, cycleUnit, cycleCount)`; new `nextBillingAt = periodEnd`. The draft invoice is issued with `dueAt = periodStart`, preserving the configured lead time.
3. Idempotency key: `renewal:{serviceId}:{periodStart.toISOString()}`. Core checks `idempotency_keys` and the unique index `invoices(kind, serviceId, periodStart)`; a repeat returns the existing invoice, never a second one.
4. Price is re-resolved from the current `product_prices`; if no active price exists, the job fails with `PRICE_MISSING`, creates a notification, and leaves `nextBillingAt` unchanged so it retries. No invoice is created.
5. Create `DRAFT` invoice → advance `service.nextBillingAt` → enqueue `billing.issue-invoices` → all in one `UnitOfWork`.
6. Suspended and cancelled services are skipped. Suspended services resume renewal from their original period dates when unsuspended (handled by `billing.apply-suspension` keeping `nextBillingAt` untouched).

### 6.4 Proration (plan changes mid-cycle)

- Only `cycleUnit`, `cycleCount`, or config-option price changes trigger proration; quantity changes use the same math per unit.
- `usedDays / totalDays` is computed with `core/dates` (`differenceInCalendarDaysUTC` and `daysInCycleUTC`), not milliseconds, so leap years and month ends behave predictably.
- Credit for unused old period: `roundHalfUpDiv(oldPrice × unusedDays, totalDays)`.
- Charge for remaining new period: `roundHalfUpDiv(newPrice × remainingDays, totalDays)`.
- Net amount is emitted as an `invoice_items` pair (credit line + charge line) on a `DRAFT`/`UNPAID` adjustment invoice; negative lines are allowed only in adjustment invoices and always have a reason in audit metadata.
- Tests cover: upgrade mid-month, downgrade mid-month, 31 Jan + 1 month, 29 Feb leap year, 1-year cycles.

### 6.5 Credits and overpayment

- A credit has `amountMinor`, `remainingMinor`, `currency`, optional `expiresAt`. Expired credits are excluded by `core/credits`.
- `credit_applications` unique `(creditId, invoiceId)` prevents double application.
- Overpayment posts a payment transaction for the full amount, applies up to the balance, and creates a new `Credit` of kind `OVERPAYMENT` for the remainder. One transaction → one credit, with the transaction id as `reference`.
- Refund of an overpayment consumes the credit first; core rejects a refund that would exceed the remaining posted, non-refunded amount.

### 6.6 Month-end and date rules (`packages/core/dates`)

- `addCyclesUTC(date, unit, count)`: `MONTH` → clamp day to last day of target month; `YEAR` → same with February 29 → February 28 in non-leap years.
- `dueDateUTC(issueDate, netDays)`: calendar-day addition in UTC.
- `startOfUTCDay`, `endOfUTCDay`, `differenceInCalendarDaysUTC`, `daysInCycleUTC`.
- No other package may add/subtract months or years. A CI rule greps for `.setMonth`, `.setFullYear`, `date-fns`, or `dayjs` outside `core/dates`.
- Tests include every month-end case, leap years, and a check that results are independent of the machine timezone (CI runs with a non-UTC `TZ`).

### 6.7 Idempotency strategy

Three layers, in order:

1. **Key check in core.** Every mutating core command accepts `requestKey`. `idempotency_keys(scope, key)` unique. If `COMPLETED`, the stored result is returned. If `IN_PROGRESS`, a `ConcurrentRequest` error is returned (the caller retries). If absent, insert `IN_PROGRESS`.
2. **DB uniqueness.** Unique constraints are the final guard: `invoices(kind, serviceId, periodStart)`, `credit_applications(creditId, invoiceId)`, `transactions.idempotencyKey`, `webhook_events(source, eventId)`, `job_runs(jobName, idempotencyKey)`, `coupon_redemptions(couponId, orderId)`.
3. **State guards.** State machines reject a second application of the same transition (e.g. double approval finds status `APPROVED` and throws).

On success, core writes `result` and sets `COMPLETED` in the same `UnitOfWork`. On failure it sets `FAILED` so a deliberate retry with the same key is rejected and a new key must be issued. Webhook keys use `(source, eventId)`; job keys use natural business keys, never a random UUID.

---

## 7. Worker jobs

`apps/worker` uses BullMQ with named queues: `billing`, `provisioning`, `payments`, `notifications`, `maintenance`, `webhooks`.

**Default retry policy:** 5 attempts, exponential backoff `base 60s × 2^(attempt−1)` with ±10% jitter, cap 3600s. After the final attempt the job moves to `failed`; a `JobRun` row with status `DEAD` is written and a staff notification is emitted. Idempotency keys are stable across retries.

| Job | Queue | Schedule | Idempotency key | Notes |
|---|---|---|---|---|
| `billing.generate-renewals` | billing | Daily 01:00 UTC | `renewal:{serviceId}:{periodStart}` | Creates draft renewal invoices `billing.renewalLeadDays` (default 7) before due; reads setting at run time. |
| `billing.issue-invoices` | billing | Hourly | `issue:{invoiceId}` | Draft → Unpaid, assigns number, sends invoice email once. |
| `billing.mark-overdue` | billing | Daily 03:00 UTC | `overdue:{invoiceId}:{dueDate}` | Uses `core/dates`; timezone-independent. |
| `billing.send-reminders` | billing | Daily 04:00 UTC | `reminder:{invoiceId}:{offsetDays}` | Offsets from `billing.reminderOffsetDays` (default −3, +1, +3, +7); one notification per offset. |
| `billing.apply-suspension` | billing | Daily 05:00 UTC | `suspend:{serviceId}:{invoiceId}` | Triggers at `billing.autoSuspendOverdueDays` (default 7); calls module `suspend`. |
| `billing.apply-termination` | billing | Daily 05:30 UTC | `terminate:{serviceId}:{invoiceId}` | Triggers at `billing.autoTerminateOverdueDays` (default 30); calls module `terminate`. |
| `billing.reconcile-balances` | billing | Daily 06:00 UTC | `reconcile:{date}` | Verifies `balanceMinor` vs transaction/credit sums; alerts on mismatch. |
| `provisioning.provision` | provisioning | On order accept | `provision:{serviceId}:{requestKey}` | Calls module port; PENDING → ACTIVE/FAILED. |
| `provisioning.suspend` | provisioning | From billing job | `suspend:{serviceId}:{requestKey}` | Idempotent at module level. |
| `provisioning.unsuspend` | provisioning | On payment cleared | `unsuspend:{serviceId}:{requestKey}` | Idempotent at module level. |
| `provisioning.terminate` | provisioning | On staff action | `terminate:{serviceId}:{requestKey}` | Never retried automatically after a confirmed remote delete. |
| `provisioning.sync-status` | provisioning | Every 15 min | `sync:{serviceId}:{15minBucket}` | Reconciles remote state into core via state machine. |
| `payments.approve` | payments | On staff approval | `payment:{transactionId}:approve` | Posts transaction, updates invoice, triggers unsuspend. |
| `payments.reject` | payments | On staff rejection | `payment:{transactionId}:reject` | Requires reason; no money posted. |
| `payments.proof-sla-alert` | payments | Every 15 min | `sla:{transactionId}:{threshold}` | Emails billing staff on new proof and on breach of `payments.proofApprovalSlaBusinessHours` (default 4); notifies the `payments.fallbackApproverRoleKey` role on breach. |
| `payments.expire-submitted` | payments | Daily 02:30 UTC | `expire-proof:{transactionId}` | Flags proofs still unapproved past the configured SLA for staff review; no automatic rejection. |
| `email.send` | notifications | On demand | `email:{templateCode}:{entityId}:{eventKey}` | Queued so mail failure never blocks billing. |
| `webhooks.process` | webhooks | On receipt | `webhook:{source}:{eventId}` | Signature/timestamp checked before enqueue. |
| `jobs.cleanup` | maintenance | Daily 07:00 UTC | `cleanup:{date}` | Purges expired idempotency keys and stale queue rows per retention policy. |

Scheduling uses BullMQ repeatable jobs with UTC cron expressions. All schedules and retries are declared in one registry file so an admin screen can display them. Every timing/offset threshold above is read from `settings` at run time (§4.7) — none is a code constant. Every monetary value in a job payload follows `{ amount: string, currency }` (§2.1).

---

## 8. Gateway and module interfaces

Interfaces live in `packages/core/ports`. Implementations live in `packages/gateways` and `packages/modules` and import **only** the ports and their own Zod schemas.

### 8.1 PaymentGateway

```ts
// packages/core/ports/payment-gateway.ts
import type { Currency, Money } from "../money";   // the single core Money type, §2.1
// Money is { readonly amount: bigint; readonly currency: Currency }; never a number.

interface BeginPaymentInput {
  transactionId: string;
  invoiceId: string;
  clientId: string;
  amount: Money;
  idempotencyKey: string;
  returnUrl: string;
}

interface PaymentInstructions {
  kind: "BANK_TRANSFER" | "REDIRECT" | "WALLET";
  displayText: string;                 // shown to client, already localised/safe
  details: Record<string, string>;     // bank name, account title, IBAN, etc.
  expiresAt?: Date;
}

type PaymentResolution =
  | { status: "CAPTURED"; capturedAmount: Money; externalRef: string }
  | { status: "REQUIRES_APPROVAL"; externalRef?: string }
  | { status: "FAILED"; reason: string };

interface PaymentGateway {
  readonly key: string;                          // e.g. "manual_bank_transfer"
  readonly displayName: string;
  readonly supportedCurrencies: readonly Currency[];
  readonly configSchema: ZodTypeAny;             // validates decrypted GatewayConfig.configEncrypted

  beginPayment(input: BeginPaymentInput): Promise<PaymentInstructions>;
  resolvePayment(input: {
    transactionId: string;
    amount: Money;
    proofMetadata?: { storageKey: string; sha256: string; mimeType: string };
    externalRef?: string;
  }): Promise<PaymentResolution>;
  verifyWebhook(input: {
    source: string;
    rawBody: Buffer;
    headers: Record<string, string | string[] | undefined>;
    now: Date;
  }): Promise<{ valid: boolean; eventId?: string }>;
  refund(input: {
    transactionReference: string;
    amount: Money;
    idempotencyKey: string;
  }): Promise<{ externalRef: string; status: "REFUNDED" | "PENDING" }>;
}
```

**v1 Manual Bank Transfer behaviour:** `beginPayment` returns configured bank details; `resolvePayment` always returns `REQUIRES_APPROVAL` with the proof metadata; `verifyWebhook` returns `{ valid: false }` (no inbound webhook in v1); `refund` is a no-op external step — the core records an internal refund transaction only. No gateway ever receives or stores card data.

**v1 stub gateway:** registered alongside `manual_bank_transfer` and implements the same port with deterministic, in-memory behaviour (no external calls). It exists solely to prove interface conformance in tests and a non-production smoke path; it is never enabled for real invoices in production. The first real local gateway integration is the **v1.1: local gateway** roadmap item and adds one package plus one `gateway_configs` row, with no core change. Concrete providers listed only as future possibilities: JazzCash, Easypaisa, PayPal, Stripe.

### 8.2 ProvisioningModule

```ts
// packages/core/ports/provisioning-module.ts
type ModuleCapability =
  | "provision" | "suspend" | "unsuspend" | "terminate" | "syncStatus" | "clientView";

interface ModuleContext {
  serviceId: string;
  clientId: string;
  productId: string;
  moduleConfig: unknown;      // decrypted + validated by module's configSchema
  serviceMetadata: unknown;   // services.metadata validated by module's metadataSchema
  configValues: ReadonlyArray<{ groupKey: string; optionKey: string; value?: string }>;
  idempotencyKey: string;
  correlationId: string;
  actor: { type: "USER" | "SYSTEM"; id?: string };
}

interface ModuleResult {
  status: "SUCCESS" | "PENDING" | "FAILED";
  externalRef?: string;
  metadata?: Record<string, unknown>;   // merged into services.metadata via Zod
  message?: string;
  retryable: boolean;
}

interface ProvisioningModule {
  readonly key: string;                    // e.g. "internal_manual", later "cpanel_whm", "registrar"
  readonly displayName: string;
  readonly configSchema: ZodTypeAny;
  readonly metadataSchema: ZodTypeAny;
  readonly capabilities: readonly ModuleCapability[];

  provision(ctx: ModuleContext): Promise<ModuleResult>;
  suspend?(ctx: ModuleContext): Promise<ModuleResult>;
  unsuspend?(ctx: ModuleContext): Promise<ModuleResult>;
  terminate?(ctx: ModuleContext): Promise<ModuleResult>;
  syncStatus?(ctx: ModuleContext): Promise<ModuleResult>;
  getClientView?(ctx: ModuleContext): Promise<Record<string, string>>;
}
```

Rules:
- Optional methods correspond to `capabilities`; core checks capability before calling.
- `services.metadata` is opaque to core. Only the owning module reads/writes it, through `metadataSchema`.
- A module must be idempotent for a given `ctx.idempotencyKey`. Core also dedupes before calling.
- Module credentials are decrypted only inside the module adapter and never included in results, logs, or audit `after` snapshots.

### 8.3 Registration and configuration

1. **Compile-time registration.** `apps/web` and `apps/worker` each have a composition root:

   ```ts
   const gateways = createGatewayRegistry()
     .register(manualBankTransfer)           // from packages/gateways
      .register(stubGateway);                 // interface proof; disabled in production
   const modules = createModuleRegistry()
     .register(internalManualModule);        // from packages/modules
   ```

   Registries are plain `Map<string, Port>` objects in core, with `get(key)`, `has(key)`, and `list()`. Core receives the registry as a dependency; it never imports a concrete file.

2. **Runtime configuration.** `gateway_configs` and `module_configs` rows hold `enabled`, supported currencies, and `configEncrypted`. An admin can enable/disable and edit settings through permission-gated screens. Registry lookup fails closed: an unknown or disabled key blocks the action with a clear error and a staff notification.

3. **Product binding.** `products.moduleKey` selects a module at order time; `order_items.moduleKeySnapshot` and `services.moduleKey` preserve that choice. Changing a product's module later does not move existing services.

4. **Adding v2/v3.** Add a package exporting a `ProvisioningModule`, register it in both composition roots, insert one `module_configs` row. No core change, no migration.

---

## 9. Authorization model

### 9.1 Roles and permissions

Permissions are strings `resource.action` stored in `permissions` and granted through `role_permissions`. Seeded system roles:

| Role | Representative permissions |
|---|---|
| `ADMIN` | All permissions, including `staff.manage`, `settings.manage`, `modules.manage`, `gateways.manage`, `impersonate`, `payments.refund`, `audit.read`. |
| `BILLING` | `clients.read`, `invoices.read/write/issue/void`, `payments.approve/reject/refund`, `credits.manage`, `coupons.manage`, `tax.manage`, `audit.read`, `notifications.read`. No `catalogue.manage`, `modules.manage`, `staff.manage`. Primary proof approvers. |
| `BILLING_FALLBACK` | Subset of `BILLING` for the approval queue only: `payments.approve/reject`, `invoices.read`, `audit.read`, `notifications.read`. Receives SLA-breach alerts when a primary approver has not responded within `payments.proofApprovalSlaBusinessHours`. The role key is configured by `payments.fallbackApproverRoleKey`; the exact name and membership are an open question. |
| `SUPPORT` | `clients.read`, `tickets.read/write/assign`, `kb.manage`, `announcements.manage`, `notifications.read`. No money permissions. Department scope additionally restricts tickets via `staff_departments`. |
| Custom roles | Any subset; deny by default. |

Permission keys used by the UI/API include: `clients.read/write`, `contacts.write`, `catalogue.manage`, `orders.read/accept/reject`, `services.read/manage/terminate`, `invoices.read/create/issue/void/adjust`, `payments.approve/reject/refund`, `credits.manage`, `coupons.manage`, `tax.manage`, `tickets.read/write/assign`, `kb.manage`, `announcements.manage`, `email_templates.manage`, `audit.read`, `jobs.read`, `gateways.manage`, `modules.manage`, `settings.manage`, `staff.manage`, `impersonate`.

### 9.2 Ownership

- A client user's accessible client set is `client_memberships` rows with `status = ACTIVE` and an active `User`, computed per request from the DB (not only from a long-lived JWT claim).
- Every client-owned entity carries `clientId`: `orders`, `services`, `invoices`, `transactions`, `credits`, `tickets`, `contacts`.
- Ownership rule: `entity.clientId ∈ ctx.clientIds` unless the session is an active, unexpired impersonation for that client.
- Ticket messages add a second rule: `visibility = PUBLIC` for client sessions; `INTERNAL` and `SYSTEM` are staff-only and are filtered in the query, not hidden only in the UI.
- Staff with `*.read` permissions still need a permission for the entity type, but no client ownership check. Support staff are additionally constrained to their `staff_departments` for tickets.

### 9.3 Request pattern (mandatory in every route handler / server action)

```ts
export async function POST(request: Request) {
  const input = OrderInputSchema.parse(await request.json());       // 1. Zod
  const ctx = await requireSession();                              // 2. auth
  await authorize(ctx, "orders.create", input.clientId);           // 3. role AND ownership
  const result = await core.placeOrder(ctx, input, uow, clock);    // 4. core
  return Response.json(result);                                    // 5. typed result
}
```

- `authorize` checks role permission for staff **and** ownership for clients in one place; there is no "client bypass because permission exists".
- Middleware may only do coarse redirects (unauthenticated → `/login`). It is never the authorization decision.
- A Vitest test with a denied actor is required for every new handler/action.

### 9.4 Impersonation

- Permission `impersonate`, normally only `ADMIN`.
- Requires a reason, sets `expiresAt` (suggested 30 minutes, configurable), and is recorded in `impersonation_sessions` plus `audit_logs`.
- During impersonation the portal shows a persistent banner with the real staff identity and a one-click "End session".
- All writes carry `onBehalfOfClientId` and the real actor id in audit rows.
- Recommendation: **read-only by default**; actions require an explicit, separately audited elevation. This is an open question in the PRD.

---

## 10. Security plan

### 10.1 Secrets

- `SECRET_ENCRYPTION_KEY` (AES-256-GCM, 32 bytes) is supplied only as a server environment variable. `configEncrypted` in `gateway_configs`/`module_configs` and `valueEncrypted` in `settings` are the only allowed secret stores.
- Each encrypted value stores a version prefix; `configKeyVersion`/key version supports rotation without downtime.
- Secrets are decrypted on demand inside the adapter that needs them. They are never logged, never placed in audit `before`/`after` snapshots, never returned to the browser, and never included in error messages.
- `.env` files stay out of Git. VPS env files are owner-only (`chmod 600`).

### 10.2 No card data

No card fields exist in the schema. Gateways that eventually support cards must use hosted pages or tokenization; only an opaque token reference may be stored in `transactions.metadata`, never PAN, CVV, or expiry.

### 10.3 Audit logging

- Core writes an audit row for every money change (invoice status, transaction approval/rejection/refund, credit issue/application), every service state change, role/permission change, membership change, impersonation start/end, secret change, and webhook decision.
- Rows include actor type/id, action, entity type/id, before/after, request id, IP, `onBehalfOfClientId`.
- Append-only: application DB role has `INSERT`/`SELECT` only on `audit_logs`; retention and export are operational processes, not application deletes.
- Audit writes share the business `UnitOfWork`: if the audit insert fails, the business change rolls back.

### 10.4 Rate limiting

Redis-backed limits keyed by IP and user:

| Surface | Limit (initial) |
|---|---|
| Login / password reset request | 5 per 15 min per IP + per email |
| TOTP verification | 5 per 5 min per user |
| Proof upload | 10 per hour per user |
| Ticket creation | 20 per hour per user |
| Webhook intake | 60 per min per source IP |
| Invoice PDF / private file download | 60 per hour per user |

Responses return `429` with `Retry-After`. Limits are settings, so they can be tuned without a code change.

### 10.5 File uploads

- Allowlist by MIME **and** magic-byte sniffing: PDF, PNG, JPEG only for v1. Max 5 MB per file (configurable).
- Files are written outside the web root to private storage with a random `storageKey`; only metadata is stored in `payment_proofs` / `ticket_attachments`, plus SHA-256 for integrity.
- At proof submission core computes SHA-256 and checks `payment_proofs.sha256`; a match flags the proof for billing-staff review before approval (whether the match is per client or global is an open question). The submitted `bankReference` must be unique and the amount must match the invoice balance in minor units and currency; both checks run again at approval (§4.5).
- Downloads go through a route handler that re-checks role and ownership; no public/static URL is ever issued. Optional signed URLs expire in 10 minutes.
- Filenames are sanitized; file contents are never rendered inline in a page; images are served with `Content-Disposition: attachment` and a restrictive CSP.
- Malware scanning (e.g. ClamAV) is recommended but not assumed in v1; adding it must not change the schema.

### 10.6 Webhooks

- Verify HMAC-SHA256 over the **raw** body using the gateway's configured secret, with a timestamp header and ±5 minute tolerance.
- Constant-time comparison; reject if verification fails before enqueuing.
- Deduplicate on `(source, eventId)` with a DB unique constraint; store raw payload in `webhook_events` for replay/investigation.
- An event that fails processing remains recorded with an error; a manual replay uses the same idempotency key and cannot double-apply.

### 10.7 2FA, sessions and cookies

- Better Auth handles password hashing, email verification, reset tokens, and sessions.
- Staff TOTP is mandatory at launch; client TOTP available. Recovery codes are hashed at rest.
- Sensitive operations (impersonation start, refund, secret/gateway config change, staff role change) require a recent authentication check (`step-up`) in addition to the role check.
- Secure, `HttpOnly`, `SameSite=Lax` cookies; CSRF protection enabled; strict CSP; no secrets in client bundles.

### 10.8 Operational security

- Least-privilege DB role; no superuser for the app.
- TLS terminated at the reverse proxy; HTTP redirected to HTTPS.
- Centralized logs with secret redaction; never log request bodies for payment endpoints.
- Dependency scanning and regular patching in CI.
- Backup and restore drill before launch; see PRD M9.

---

## 11. How v2 and v3 plug in without core schema changes

### 11.1 v2 — cPanel/WHM shared hosting module (design only)

- Add `packages/modules/src/cpanel-whm` exporting a `ProvisioningModule` with key `cpanel_whm`.
- `configSchema` validates host, API token, and port; the token is stored in `module_configs.configEncrypted`.
- `metadataSchema` validates hosting-specific `services.metadata` fields (account username, package name, domain, server id, remote suspension flag).
- `provision`, `suspend`, `unsuspend`, `terminate`, `syncStatus`, and `getClientView` implement the existing port. `services.status` remains the source of truth; remote state is reconciled by `provisioning.sync-status`.
- Product setup is data: a `products` row with `moduleKey = "cpanel_whm"`, `product_prices` for monthly/yearly cycles, and config option groups for package/storage choices.
- No new table, no new column, no core import. The client sees hosting details through `getClientView`.

### 11.2 v3 — Domain registrar module (design only)

- Add `packages/modules/src/registrar` exporting a `ProvisioningModule` with key `registrar` (and, if needed, a registrar-specific extension port in `packages/modules` — still outside core).
- `metadataSchema` validates domain-specific `services.metadata`: domain name, expiry date, nameservers, auth/EPP code, registrar tag, lock flags.
- Domain registration is an ordinary `OrderItem` → `Service` → `Invoice` flow. Multi-year registration works because cycles are `(YEAR, count)` values in `product_prices`, not a hard-coded enum.
- Renewal uses the existing `billing.generate-renewals` job with `periodStart`/`periodEnd` from `core/dates`; expiry dates are stored in module metadata and synced back by `provisioning.sync-status`.
- Registrar webhooks land in `webhook_events` with `source = "registrar"` and are processed by the existing webhook job and idempotency rules.
- Availability/WHOIS checks are module methods exposed through a module route that calls the port; they never add a core table.

### 11.3 Why no schema change is needed

The core schema stores **commerce facts** (who bought what, at what price, for which period, with what status). Product-specific facts live in `services.metadata` with a module-owned Zod schema and in `module_configs`. Because `packages/core` treats metadata as opaque and cycles as `(unit, count)`, a new product type is a new module package plus configuration rows. The only future schema changes would be genuinely new cross-product capabilities (for example, per-client tax exemption certificates), which should be raised as a separate architecture proposal.

---

## 12. Testing and quality gates

- **Vitest (required for every billing change):** money arithmetic and rounding, tax inclusive/exclusive and multi-rule, proration (upgrade/downgrade/month-end/leap), credit application and overpayment, invoice numbering, all state-machine transitions and forbidden transitions, idempotency replay, authorization denial cases.
- **Money boundary tests:** `Money` round-trip through `MoneyWireSchema`; explicit rejection of raw numbers, decimal strings, and `{ amount: number, currency }`; a lint fixture proving the no-raw-number-money rule fails the build.
- **Settings-driven automation tests:** change each `settings` key (renewal lead, reminder offsets, suspend/terminate days, SLA hours) and assert the behaviour follows; no threshold literal outside seed data.
- **Fraud and SLA tests:** duplicate bank reference, invoice amount mismatch, duplicate file hash flag, 4-business-hour breach alert, fallback approver notification, double approval rejection.
- **Gateway conformance test:** the stub gateway drives `beginPayment` → `resolvePayment` through core, proving the port without importing a concrete gateway into core.
- **FX tests:** admin-managed rate applied with half-up rounding, typed missing-rate error, and an invoice's snapshotted rate unchanged after a rate edit.
- **Integration tests:** repository implementations against a disposable Postgres database, including unique-constraint guards and rollback on audit failure.
- **Playwright:** full client journey (register → order → invoice → proof upload → staff approval → service active → ticket), client cross-account isolation, and staff permission denials.
- **CI gates:** `pnpm install --frozen-lockfile`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`, core-import rule, date-math grep rule, **money rule / boundary-shape lint**, and lint with zero errors.
- A task is not finished until tests and typecheck pass and the changes are summarized.

---

## 13. Deployment outline (Docker Compose on VPS)

Services: `web` (Next.js), `worker` (BullMQ), `postgres`, `redis`, plus a one-off `migrate` service that runs Prisma migrations before web/worker start. Optional reverse proxy for TLS.

Required environment: `DATABASE_URL`, `REDIS_URL`, `BETTER_AUTH_SECRET`, `SECRET_ENCRYPTION_KEY`, `SMTP_*`, `APP_URL`, and per-gateway/module secrets stored encrypted in the DB. Volumes for Postgres data and private upload storage. Backups cover Postgres, upload storage, and the encryption key (stored separately); a restore drill is part of M9.

---

## Open questions

Remaining owner inputs after the 2026-11-21 decisions. Answered items — ORM/money shape and serialization, Manual Bank Transfer plus stub gateway, PKR/USD with an admin FX setting, SLA target and fraud checks, automation thresholds, five billing cycles, exclusive effective-dated tax mechanism, and legacy scope — have been removed.

1. **Catalogue data:** labelled demo products/prices for M2, or will the owner supply the real list and prices first?
2. **Client currency selection:** with PKR as base and USD available, is currency client-selectable or fixed per client, and is PKR always the default?
3. **Exchange rate operations:** cadence, source of truth, and whether the invoice-issue snapshot is approved. Admin editing is already decided.
4. **Bank details:** which account(s), title, account/IBAN, branch, and which currencies does each accept?
5. **Bank reference format:** what format must the unique reference follow, and is it client-entered or system-generated?
6. **Duplicate file-hash response:** block submission or flag for manual review, and match per client or globally? Detection itself is already decided.
7. **Fallback approver activation:** exact users/group for `BILLING_FALLBACK` and the escalation chain after a breach. The role is already decided.
8. **Business-hour calendar:** timezone and holiday calendar for the 4-hour SLA. The 4-hour target is already decided.
9. **Proof files:** allowed MIME types, max size, retention, who may view proofs, and is malware scanning required at launch?
10. **Invoice numbering:** required format, and whether numbers must be gapless or may be backdated.
11. **SMTP:** provider, credentials, and sender identity shown to clients.
12. **Impersonation:** read-only by default or full action with a banner, and who may hold `impersonate`?
13. **Tax application details:** line-level versus one rounded invoice total, compounding, and the actual rate/name/effective-date values. The mechanism is already decided.
14. **Client-side roles:** is the set exactly `OWNER / ADMIN / VIEWER`, or are different labels/permissions needed?
15. **Staff permissions and second module:** exact permission split for `ADMIN`, `BILLING`, `BILLING_FALLBACK`, `SUPPORT`, and whether M6 also registers a second dummy module. The fallback role and v1 gateway set are already decided.
16. **Void with proof:** may `invoices.void` be used on an `UNPAID` invoice with a submitted, unapproved proof, and what happens to that proof?
17. **Display timezone:** Asia/Karachi, user-selected, or UTC for admin/portal presentation.
18. **Credits:** do credits expire by default, and after how long?
19. **Retention:** periods for `audit_logs`, `job_runs`, `webhook_events`, and emitted mail, plus the backup schedule.
20. **v1.1 local gateway:** JazzCash or Easypaisa, and is a sandbox available? The roadmap item is already decided.
21. **v2/v3 timing:** separate milestones after v1 launch, or planned immediately after M9?
