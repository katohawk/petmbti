"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import {
  AxisBreakdown,
  getProfileByValue,
  isPersonalityType,
  PersonalityType
} from "@/lib/personality";

type StoredResult = {
  petName?: string;
  species?: string;
  type?: string;
  breakdown?: AxisBreakdown[];
};

const STORED_RESULT_KEY = "petmbti:lastResult";
let cachedStoredResultRaw: string | null | undefined;
let cachedStoredResult: StoredResult | null = null;

type ResultClientProps = {
  initialType?: string;
  initialPetName?: string;
  initialSpecies?: string;
};

export function ResultClient({
  initialType,
  initialPetName,
  initialSpecies
}: ResultClientProps) {
  const stored = useSyncExternalStore(
    subscribeToStoredResult,
    readStoredResult,
    getServerStoredResult
  );
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const typeValue = initialType ?? stored?.type;
  const profile = getProfileByValue(typeValue);
  const petName = initialPetName || stored?.petName || "Your pet";
  const species = initialSpecies || stored?.species || "Pet";
  const breakdown = stored?.breakdown;

  const checkoutPayload = useMemo(() => ({
    type: isPersonalityType(typeValue) ? typeValue : undefined,
    petName,
    species,
    email
  }), [email, petName, species, typeValue]);

  async function createCheckout() {
    setError("");

    if (!checkoutPayload.type) {
      setError("The result type is invalid. Please retake the test.");
      return;
    }

    if (!email.trim()) {
      setError("Enter the email address that should receive the full report.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(checkoutPayload)
      });
      const data = await response.json() as { url?: string; error?: string };

      if (!response.ok || !data.url) {
        throw new Error(data.error || "Could not create the checkout session.");
      }

      window.location.href = data.url;
    } catch (checkoutError) {
      setError(checkoutError instanceof Error ? checkoutError.message : "Could not create the checkout session.");
      setLoading(false);
    }
  }

  if (!profile) {
    return (
      <main className="simple-page">
        <section className="message-panel">
          <p className="eyebrow">Result Missing</p>
          <h1>No result to show yet</h1>
          <p>Complete the 16-question quiz first, and the site will generate a four-letter personality type for your pet.</p>
          <Link className="button primary" href="/quiz">Start the Test</Link>
        </section>
      </main>
    );
  }

  return (
    <main>
      <section className="result-hero">
        <div className="result-copy">
          <p className="eyebrow">Free Result</p>
          <h1>{petName} is {profile.type}</h1>
          <p className="hero-lede">{profile.name}: {profile.tagline}</p>
          <p>{profile.freeSummary}</p>
        </div>
        <Image
          className="result-image"
          src={profile.image}
          alt={`${profile.type} result illustration`}
          width={460}
          height={460}
          priority
        />
      </section>

      <section className="band">
        <div className="result-columns">
          <article className="result-block">
            <h2>Free Overview</h2>
            <div className="tag-list">
              {profile.strengths.map((strength) => (
                <span key={strength}>{strength}</span>
              ))}
            </div>
            <h3>Care Notes</h3>
            <ul className="clean-list">
              {profile.careTips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </article>

          <article className="result-block accent">
            <h2>Unlock the Full Report</h2>
            <p>
              The full report includes temperament, stress points, a training plan, care rhythm, and environment recommendations. After payment, it appears on-screen and is sent by email.
            </p>
            <label>
              Email for delivery
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
              />
            </label>
            {error ? <p className="form-error">{error}</p> : null}
            <button className="button primary" onClick={createCheckout} disabled={loading} type="button">
              {loading ? "Redirecting to Stripe..." : "Pay to View Full Report"}
            </button>
          </article>
        </div>
      </section>

      {breakdown ? (
        <section className="band muted">
          <div className="section-header">
            <p className="eyebrow">Axis Scores</p>
            <h2>Four behavior axes</h2>
          </div>
          <div className="axis-grid">
            {breakdown.map((axis) => {
              const total = Math.max(axis.leftScore + axis.rightScore, 1);
              const leftWidth = Math.round((axis.leftScore / total) * 100);

              return (
                <article className="axis-card" key={axis.axis}>
                  <div className="axis-labels">
                    <strong>{axis.left} {axis.leftLabel}</strong>
                    <strong>{axis.right} {axis.rightLabel}</strong>
                  </div>
                  <div className="axis-bar">
                    <span style={{ width: `${leftWidth}%` }} />
                  </div>
                  <p>Leans {axis.winner}, with {axis.confidence}% separation.</p>
                </article>
              );
            })}
          </div>
        </section>
      ) : null}
    </main>
  );
}

function subscribeToStoredResult(callback: () => void) {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function readStoredResult(): StoredResult | null {
  if (typeof window === "undefined") {
    return null;
  }

  const raw = window.localStorage.getItem(STORED_RESULT_KEY);

  if (raw === cachedStoredResultRaw) {
    return cachedStoredResult;
  }

  cachedStoredResultRaw = raw;

  if (!raw) {
    cachedStoredResult = null;
    return null;
  }

  try {
    cachedStoredResult = JSON.parse(raw) as StoredResult;
    return cachedStoredResult;
  } catch {
    window.localStorage.removeItem(STORED_RESULT_KEY);
    cachedStoredResultRaw = null;
    cachedStoredResult = null;
    return null;
  }
}

function getServerStoredResult() {
  return null;
}
