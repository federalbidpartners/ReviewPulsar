# ReviewPulsar

More reviews. More calls. Less software.

ReviewPulsar is the affordable review growth engine for local businesses that want Podium and Birdeye-style outcomes without enterprise pricing.

## Core Promise

Every finished job should create either a public review, a recovered unhappy customer, or a clear next action.

## MVP

- Business profile setup
- Customer import and request status
- Neutral SMS and email review request workflow
- Google review link generator
- Review request history
- Google review monitoring dashboard
- AI reply drafts
- Bad-review rescue workflow
- Weekly review gap report
- Simple competitor tracker

## Compliance Guardrails

ReviewPulsar should never do review gating. Ask all eligible real customers neutrally. Do not ask whether a customer was happy and only route happy customers to Google.

- Get SMS consent before sending review requests.
- Include opt-out language such as "Reply STOP to opt out."
- Never generate fake reviews.
- Never pay for positive reviews.
- Never suppress negative reviews.
- Keep AI replies draft-only until approved.
- Store consent source, timestamp, and phone number.

## Pricing Direction

- Starter: $39/mo
- Growth: $79/mo
- Pro: $149/mo
- Agency: $299/mo+
- Setup fee: $199-$499

## Development

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
```

Lint:

```bash
npm run lint
```

## Supabase Security Direction

Supabase is the recommended backend for the first real SaaS version:

- Supabase Auth for owners, staff, and agency users.
- Postgres tables scoped by account and location.
- Row-level security on every exposed table.
- Edge Functions for Twilio, Resend, OpenAI, Google, and Stripe secrets.
- Audit logs for consent, review requests, reply approvals, and rescue workflows.

See [docs/supabase-security-plan.md](docs/supabase-security-plan.md) and [supabase/schema.sql](supabase/schema.sql).

## Payments

Stripe is intentionally not wired yet. The front end has pricing and calls to action, but real checkout should be added when you are ready to accept payments and have Stripe products/prices created.

Recommended Stripe setup:

- Starter recurring price
- Growth recurring price
- Pro recurring price
- Setup fee one-time price
- Stripe Checkout session endpoint
- Webhook handler for subscription and payment status
- Customer portal for plan changes and cancellation
