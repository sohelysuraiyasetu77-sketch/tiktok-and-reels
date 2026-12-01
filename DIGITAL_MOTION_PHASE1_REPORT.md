# Digital Motion — Phase 1 implementation status

**Repository:** `sohelysuraiyasetu77-sketch/tiktok-and-reels`  
**Implementation branch:** `copilot/phase1-mvp`  
**Main branch:** untouched  
**Approved stop:** no database migration, production deployment, or real-money transaction

## Progress completed safely

- Inventory of the existing branch confirms an existing `Solaimanreels.html` prototype and an additive Supabase foundation.
- Existing social, wallet, ledger, role, moderation and audit foundation is preserved and not replaced.
- Existing migration files remain documentation-only; they are not executed against a database.
- Added a branch-only implementation report for the Digital Motion naming and portal structure.

## Portal architecture

The implementation uses static portal shells because no owner Supabase project URL, anon key, service-role credentials, or approved domain is available:

- Public Digital Motion portal: `public/`
- Admin Control Room: `admin/`
- Official Super Admin: `super-admin/`
- Shared backend configuration contract: `config/backend.json`
- Shared navigation and branding contract: `config/brand.json`

No portal currently bypasses authentication or exposes service-role credentials.

## Backend/database

The repository already contains a closed-by-default Supabase foundation:

- Profiles and application roles
- User/admin/public/commission wallets
- Gift and withdrawal transaction structures
- Ledger entries and audit events
- RLS enabled on tables with direct table privileges revoked
- Day-1 public social RPCs and moderation RPCs

The existing tables and RPCs are intended to be reused by all portals. New portal shells do not create or alter database objects.

## Strict financial constraint

Gift uploads, catalog changes and withdrawal review controls are UI-only placeholders until server authorization and owner-approved catalog/rate/provider rules exist. No real gift prices, FX rates, bKash credentials or payout actions are added.

## Test status

- Static file structure: to be checked with repository/HTML validation.
- Supabase pgTAP: written but not executed because no disposable test database credentials or runtime were provided.
- RLS/RBAC/2FA: not executable in static Phase 1.
- APK build: existing workflow remains separate and must run in GitHub Actions to produce evidence.

## Remaining blockers

1. Owner-controlled Supabase project URL and test-only anon configuration.
2. Approved deployment domains for public, admin and super-admin portals.
3. Approved super-admin bootstrap identity and 2FA provider.
4. Approved gift catalog names/artwork/prices and gift commission basis.
5. Approved BDT/USD payout provider and commission rules.
6. Approved Android package ID and branding assets.

No unresolved decision is inferred. Financial and privileged operations fail closed.
