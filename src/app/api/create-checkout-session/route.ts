import { NextResponse } from "next/server";
import { getProfile, isPersonalityType } from "@/lib/personality";
import { getStripe, hasStripeConfig } from "@/lib/stripe";

export const runtime = "nodejs";

type CheckoutPayload = {
  type?: string;
  petName?: string;
  species?: string;
  email?: string;
};

export async function POST(request: Request) {
  if (!hasStripeConfig()) {
    return NextResponse.json({
      error: "Stripe is not configured. Set STRIPE_SECRET_KEY in .env.local or Vercel."
    }, { status: 503 });
  }

  const payload = await readPayload(request);

  if (!payload) {
    return NextResponse.json({ error: "The request body is not valid JSON." }, { status: 400 });
  }

  if (!isPersonalityType(payload.type)) {
    return NextResponse.json({ error: "The result type is invalid. Please retake the test." }, { status: 400 });
  }

  const email = payload.email?.trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address for report delivery." }, { status: 400 });
  }

  const stripe = getStripe();
  const profile = getProfile(payload.type);
  const origin = process.env.NEXT_PUBLIC_APP_URL || new URL(request.url).origin;
  const petName = cleanMetadata(payload.petName || "Your pet");
  const species = cleanMetadata(payload.species || "Pet");
  const cancelQuery = new URLSearchParams({
    type: payload.type,
    pet: petName,
    species
  });

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: email,
    line_items: [buildLineItem(profile.name)],
    success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/result?${cancelQuery.toString()}`,
    metadata: {
      type: payload.type,
      petName,
      species,
      email
    },
    payment_intent_data: {
      metadata: {
        type: payload.type,
        petName,
        species,
        email
      }
    }
  });

  return NextResponse.json({ url: session.url });
}

async function readPayload(request: Request): Promise<CheckoutPayload | null> {
  try {
    return await request.json() as CheckoutPayload;
  } catch {
    return null;
  }
}

function buildLineItem(profileName: string) {
  const priceId = process.env.STRIPE_PRICE_ID?.trim();

  if (priceId) {
    return {
      price: priceId,
      quantity: 1
    };
  }

  return {
    quantity: 1,
    price_data: {
      currency: process.env.REPORT_CURRENCY || "usd",
      unit_amount: Number(process.env.REPORT_PRICE_CENTS || 900),
      product_data: {
        name: "Pet MBTI Full Report",
        description: `${profileName} pet personality analysis`
      }
    }
  };
}

function cleanMetadata(value: string) {
  return value.trim().slice(0, 120);
}
