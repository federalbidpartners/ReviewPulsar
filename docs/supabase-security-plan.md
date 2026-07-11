# Supabase Security Plan

Supabase is a good fit for ReviewPulsar when the product moves from demo UI to customer data. Use it for Auth, Postgres, RLS, Edge Functions, audit records, and later Stripe subscription sync.

## Recommended Architecture

Use the browser only for authenticated user actions that are allowed by row-level security.

- Frontend: React + Vite with the Supabase publishable key only.
- Auth: Supabase Auth for owners, managers, staff, and agency users.
- Database: Postgres tables scoped by account and location.
- Access control: RLS on every table in exposed schemas.
- Server-side secrets: Edge Functions for Twilio, Resend, OpenAI, Google Business Profile, and Stripe.
- Payments: Stripe Checkout and webhooks handled server-side, with plan state stored in Supabase.
- Auditability: write consent, request, reply approval, rescue, and billing events to append-only audit tables.

## Security Rules

- Never put a Supabase secret key or service key in browser code.
- Enable RLS on all public tables.
- Policies must check account membership, not just whether a user is logged in.
- Use `TO authenticated` plus an ownership or membership predicate.
- Pair update policies with both `USING` and `WITH CHECK`.
- Do not trust editable user metadata for authorization.
- Keep SMS, email, AI, Google, and Stripe API keys in Edge Function secrets.
- Store consent source, consent timestamp, phone number, request body, and opt-out state.
- Keep AI replies draft-only until a real user approves them.

## First Tables

- `accounts`
- `account_members`
- `locations`
- `customers`
- `review_requests`
- `reviews`
- `ai_reply_drafts`
- `rescue_tasks`
- `competitors`
- `weekly_reports`
- `audit_events`
- `subscriptions`

## First Edge Functions

- `send-review-request`
- `draft-review-reply`
- `sync-google-reviews`
- `generate-weekly-report`
- `create-stripe-checkout-session`
- `stripe-webhook`

## Launch Order

1. Add Supabase project and environment variables.
2. Apply schema and RLS migration.
3. Add Supabase Auth UI.
4. Persist accounts, locations, customers, and request history.
5. Add Edge Function for neutral review requests.
6. Add Stripe Checkout when payments are ready.
7. Add Google Business Profile integration after customer onboarding validates demand.
