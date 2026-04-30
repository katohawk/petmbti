# Pet MBTI Website Design

## Goal

Build a warm, responsive pet personality test site that lets a visitor answer 16 four-choice questions, receive a free four-letter pet personality summary, and purchase a detailed report through Stripe Checkout. After payment, the customer sees the full report on the success page and receives it by email through Resend.

## Product Flow

1. Home page introduces the test and links into the quiz.
2. Quiz page collects pet name, pet type, and answers to 16 single-choice questions.
3. Result page computes a four-letter type and shows a free summary with strengths, care notes, and a paid detailed-report call to action.
4. Checkout API creates a one-time Stripe Checkout Session with report metadata.
5. Stripe redirects paid users to a success page that verifies the session server-side and renders the full report.
6. Stripe webhook listens for `checkout.session.completed` and sends the report email through Resend.

## Personality Model

The result uses four pet-specific binary axes:

- `S/I`: Social vs Independent
- `A/C`: Adventurous vs Cozy
- `P/M`: Playful vs Mindful
- `B/T`: Bold vs Tender

The 16 possible combinations each have a profile, free summary, detailed report sections, and one local placeholder image.

## Architecture

The site uses Next.js App Router with TypeScript. UI state stays client-side for the quiz and result preview. Payment, Stripe verification, webhook handling, and email sending run only in API routes or server components. The app does not require a database for the initial launch, which keeps Vercel deployment simple and reversible.

## Key Files

- `src/lib/personality.ts`: questions, scoring, profiles, and report generation.
- `src/components/QuizApp.tsx`: client-side quiz state machine.
- `src/components/ResultClient.tsx`: free result display and checkout form.
- `src/app/api/create-checkout-session/route.ts`: creates Stripe Checkout Sessions.
- `src/app/success/page.tsx`: verifies paid sessions and renders full report.
- `src/app/api/stripe/webhook/route.ts`: fulfills paid orders by email.
- `public/images/pet-*.jpg`: 16 generated 2D cartoon pet images matched to the personality types.

## Error Handling

If Stripe or Resend environment variables are missing, the app returns clear setup errors instead of failing silently. Result pages validate personality types before rendering. Webhooks ignore unsupported event types and return structured errors for signature failures.

## Verification

Core scoring and report generation are covered by Node test runner tests. Delivery verification includes `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, and a local browser check against the running Next.js server.
