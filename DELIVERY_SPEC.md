# LoxaMail Delivery Spec

**Current deliverable:** Client Access & Portal V1
**Agreed:** 2026-11-20
**Status:** This is the active build spec. Product, pricing, supplier, billing, tax, gateway and infrastructure values are supplied by the owner before implementation.

## Outcome

An internal user can create a Customer Account, create a User with a password, link them through an active CustomerMembership, and reset that user's password. The user can sign in and see only their own account in a polished, account-scoped portal.

Everything in this file is built and verified end to end before the next deliverable starts.

## Screens

| Route | Purpose |
|---|---|
| `/login` | Branded sign-in with validation, loading/error states, and role-aware redirect. |
| `/no-access` | Signed in but without an active CustomerMembership. |
| `/admin` | Dashboard with real counts and links only to screens that exist. |
| `/admin/clients` | Manage accounts, users, memberships, and password resets. |
| `/portal` | Signed-in account overview. |
| `/portal/profile` | Read-only account and contact details for the active membership. |

## Internal APIs

All are internal-only (an INTERNAL role assignment is required), JSON, and Zod validated.

- `POST /api/admin/clients/accounts`
- `POST /api/admin/clients/users`
- `POST /api/admin/clients/users/[id]/password`
- `POST /api/admin/clients/memberships`
- `DELETE /api/admin/clients/memberships/[id]`

## Data

Existing Prisma models only: `User`, `CustomerAccount`, `CustomerMembership`, `Contact`, `Role`, `InternalRoleAssignment`. No new model, field, or migration is introduced by this deliverable.

## Technical rules (not new business policy)

- Emails are lowercased and unique. Passwords are at least 8 characters and stored only as scrypt hashes.
- A new User is `ACTIVE`; login requires `ACTIVE`.
- Portal access requires at least one `ACTIVE` CustomerMembership. Every portal query is filtered by the signed-in user's active account IDs.
- Internal API guard requires an INTERNAL role assignment.
- Admin password reset changes the stored hash. Existing JWT sessions are not invalidated; that is a documented V1 limitation.
- Status values used (`ACTIVE`, `INACTIVE`, `SUSPENDED`) are the existing status labels already present in the schema/session code; no new status vocabulary is introduced.

## Visual direction

Keep LoxaMail branding: blue `#2563eb`, slate text, Inter body font and Space Grotesk display font already in `app/globals.css`. Use one consistent set of cards, tables, forms, badges, and empty/error/loading states across admin and portal. Layouts are responsive. No new logo artwork is introduced.

## Definition of done

- `npm run build`, `npm run typecheck`, and `npm run lint` pass (no new lint errors).
- Live checks pass: internal-only API access; account/user creation; duplicate email rejection; membership linkage; password reset; valid and invalid login; role-aware redirect; portal account scoping with two accounts; anonymous redirects; no dead links in admin/portal navigation.
- Temporary test records and scripts are removed.
- The next deliverable is not started until this one is confirmed working.
