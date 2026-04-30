# Pet MBTI Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a deployable Next.js pet personality test with Stripe one-time payment and Resend email fulfillment.

**Architecture:** Use Next.js App Router for pages and API routes. Keep quiz scoring in a shared pure TypeScript module so UI, server rendering, webhooks, and tests all use the same report source. Avoid a database for the first usable version by storing paid report metadata in Stripe Checkout Sessions.

**Tech Stack:** Next.js, React, TypeScript, Stripe Node SDK, Resend Node SDK, ESLint, Node test runner.

---

## File Structure

- `package.json`: scripts and dependencies.
- `.env.example`: Vercel and local setup variables for Stripe and Resend.
- `src/app/*`: public routes, API routes, metadata, and global CSS.
- `src/components/*`: client-side quiz and result components.
- `src/lib/personality.ts`: questions, scoring, profiles, and report generation.
- `tests/personality.test.ts`: regression tests for scoring and report helpers.
- `public/images/pet-01.jpg` through `public/images/pet-16.jpg`: generated 2D cartoon pet image set matched to the personality types.

## Tasks

### Task 1: Scaffold the Next.js App

- [x] Create package, TypeScript, ESLint, Next config, app layout, home page, and global CSS.
- [x] Add `.gitignore`, `.env.example`, and README setup notes.

### Task 2: Add Personality Domain Logic

- [x] Define 16 single-choice questions with four options each.
- [x] Define four binary axes and 16 personality profiles.
- [x] Implement `scoreAnswers`, `getProfile`, `buildFullReport`, and validation helpers.
- [x] Add Node tests for deterministic scoring and report generation.

### Task 3: Build Quiz and Result UI

- [x] Create a client quiz flow for pet details, one-question-at-a-time answering, progress, previous navigation, and result persistence.
- [x] Create a result page with a free summary and email-gated paid checkout button.
- [x] Create cancel and success pages.

### Task 4: Add Payment and Email Fulfillment

- [x] Add `/api/create-checkout-session` to validate payloads and create one-time Stripe Checkout Sessions.
- [x] Add `/api/stripe/webhook` to verify Stripe signatures and send paid reports through Resend.
- [x] Render the full report on `/success?session_id=...` after server-side payment verification.

### Task 5: Add Placeholder Images and Warm Responsive UI

- [x] Create 16 SVG placeholder images.
- [x] Use warm colors, compact cards, mobile-first layout, and result imagery throughout the site.

### Task 6: Verify

- [ ] Run `npm install`.
- [ ] Run `npm run lint`.
- [ ] Run `npm run typecheck`.
- [ ] Run `npm test`.
- [ ] Run `npm run build`.
- [ ] Start the local dev server and verify the app loads.
