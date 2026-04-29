import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { isPersonalityType } from "@/lib/personality";
import { sendReportEmail } from "@/lib/email";
import { getStripe, hasStripeConfig } from "@/lib/stripe";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!hasStripeConfig()) {
    return NextResponse.json({ error: "STRIPE_SECRET_KEY is not configured." }, { status: 503 });
  }

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return NextResponse.json({ error: "STRIPE_WEBHOOK_SECRET is not configured." }, { status: 503 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing Stripe signature." }, { status: 400 });
  }

  const stripe = getStripe();
  const body = await request.text();
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid webhook signature.";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    if (session.payment_status === "paid") {
      await fulfillCheckoutSession(session);
    }
  }

  return NextResponse.json({ received: true });
}

async function fulfillCheckoutSession(session: Stripe.Checkout.Session) {
  const metadata = session.metadata || {};
  const type = metadata.type;
  const email = metadata.email || session.customer_details?.email || session.customer_email;

  if (!isPersonalityType(type) || !email) {
    console.warn("Skipping report email because checkout metadata is incomplete.", {
      sessionId: session.id,
      type,
      hasEmail: Boolean(email)
    });
    return;
  }

  await sendReportEmail({
    to: email,
    type,
    petName: metadata.petName,
    species: metadata.species
  });
}

