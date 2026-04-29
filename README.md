# Pet MBTI

Pet MBTI is a warm, mobile-friendly Next.js site for a pet personality quiz. Visitors answer 16 single-choice questions, receive a free four-letter result, and can buy a detailed report through Stripe Checkout. Paid reports are rendered on the success page and sent by email with Resend.

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

Use Node.js `22.13+` or `24+` to match the dependency engine requirements used by the current toolchain.

## Required Environment Variables

- `NEXT_PUBLIC_APP_URL`: production URL for Stripe redirects.
- `STRIPE_SECRET_KEY`: Stripe secret key.
- `STRIPE_WEBHOOK_SECRET`: Stripe webhook signing secret.
- `STRIPE_PRICE_ID`: optional existing one-time Price ID.
- `REPORT_PRICE_CENTS`: fallback dynamic price, default `900`.
- `REPORT_CURRENCY`: fallback currency, default `usd`.
- `RESEND_API_KEY`: Resend API key.
- `REPORT_FROM_EMAIL`: verified sender address.

## Verification

```bash
npm run lint
npm run typecheck
npm test
npm run build
```
