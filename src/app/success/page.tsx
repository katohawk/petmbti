import Image from "next/image";
import Link from "next/link";
import type Stripe from "stripe";
import { buildFullReportText, getProfile, isPersonalityType } from "@/lib/personality";
import { getStripe, hasStripeConfig } from "@/lib/stripe";

type SuccessPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function SuccessPage({ searchParams }: SuccessPageProps) {
  const params = await searchParams;
  const sessionId = single(params.session_id);

  if (!sessionId) {
    return <MissingSession />;
  }

  if (!hasStripeConfig()) {
    return (
      <SetupMessage
        title="Stripe is not configured"
        body="STRIPE_SECRET_KEY is missing locally or in Vercel. Once configured, this page will verify the order and show the full report."
      />
    );
  }

  const sessionResult = await retrieveCheckoutSession(sessionId);

  if (sessionResult.session === null) {
    return (
      <SetupMessage
        title="Could not read the checkout session"
        body={sessionResult.error}
      />
    );
  }

  const session = sessionResult.session;
  const metadata = session.metadata || {};

  if (session.payment_status !== "paid") {
    return (
      <SetupMessage
        title="Payment is not complete yet"
        body="Stripe has not confirmed a successful payment for this order. Refresh later or return to the result page to start checkout again."
      />
    );
  }

  if (!isPersonalityType(metadata.type)) {
    return (
      <SetupMessage
        title="Report data is missing"
        body="Payment succeeded, but the Checkout metadata does not contain a valid pet personality type. Check the create-checkout-session route configuration."
      />
    );
  }

  const profile = getProfile(metadata.type);
  const reportText = buildFullReportText({
    type: metadata.type,
    petName: metadata.petName,
    species: metadata.species
  });

  return (
    <main>
      <section className="success-hero">
        <div>
          <p className="eyebrow">Payment Complete</p>
          <h1>{metadata.petName || "Your pet"} Full Report</h1>
          <p className="hero-lede">{profile.type} | {profile.name}</p>
          <p>The full report is shown below. If Resend is configured, it is also sent to the checkout email address.</p>
        </div>
        <Image
          src={profile.image}
          alt={`${profile.type} full report illustration`}
          width={460}
          height={460}
          priority
          unoptimized
        />
      </section>

      <section className="band">
        <article className="full-report">
          {reportText.split("\n").map((line, index) => {
            if (!line) {
              return <br key={index} />;
            }

            if (line.startsWith("[")) {
              return <h2 key={line}>{line.replaceAll("[", "").replaceAll("]", "")}</h2>;
            }

            if (line.startsWith("- ")) {
              return <p className="report-bullet" key={`${line}-${index}`}>{line}</p>;
            }

            return <p key={`${line}-${index}`}>{line}</p>;
          })}
        </article>
      </section>
    </main>
  );
}

function MissingSession() {
  return (
    <main className="simple-page">
      <section className="message-panel">
        <p className="eyebrow">Missing Session</p>
        <h1>Missing checkout session</h1>
        <p>Start Stripe checkout from the result page. After payment, Stripe will redirect here with the full report.</p>
        <Link className="button primary" href="/result">Back to Result</Link>
      </section>
    </main>
  );
}

function SetupMessage({
  title,
  body
}: {
  title: string;
  body: string;
}) {
  return (
    <main className="simple-page">
      <section className="message-panel">
        <p className="eyebrow">Checkout Status</p>
        <h1>{title}</h1>
        <p>{body}</p>
        <div className="hero-actions">
          <Link className="button primary" href="/result">Back to Result</Link>
          <Link className="button secondary" href="/">Home</Link>
        </div>
      </section>
    </main>
  );
}

function single(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

async function retrieveCheckoutSession(sessionId: string): Promise<
  { session: Stripe.Checkout.Session; error: null } |
  { session: null; error: string }
> {
  try {
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    return { session, error: null };
  } catch (error) {
    return {
      session: null,
      error: error instanceof Error ? error.message : "Check the Stripe configuration and session_id."
    };
  }
}
