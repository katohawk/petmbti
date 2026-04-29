import Image from "next/image";
import Link from "next/link";
import { getProfile, PERSONALITY_TYPES } from "@/lib/personality";

const featuredTypes = PERSONALITY_TYPES.map((type) => getProfile(type));

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Pet MBTI Personality Test</p>
          <h1>Pet MBTI</h1>
          <p className="hero-lede">
            Answer 16 light questions about your pet&apos;s social style, curiosity, emotional expression, and stress response to receive a four-letter personality profile.
          </p>
          <div className="hero-actions">
            <Link className="button primary" href="/quiz">Start the Test</Link>
            <a className="button secondary" href="#types">Explore 16 Types</a>
          </div>
        </div>
        <div className="hero-visual" aria-label="Pet personality test illustration">
          <Image
            src="/images/pet-01.svg"
            alt="Warm pet illustration placeholder"
            width={520}
            height={520}
            priority
            unoptimized
          />
        </div>
      </section>

      <section className="band">
        <div className="section-header">
          <p className="eyebrow">How it works</p>
          <h2>From behavior clues to better care</h2>
        </div>
        <div className="steps">
          <article className="step-card">
            <span>01</span>
            <h3>Answer the quiz</h3>
            <p>Each question has four options covering strangers, novelty, training, solitude, and pressure.</p>
          </article>
          <article className="step-card">
            <span>02</span>
            <h3>Get the type</h3>
            <p>The scoring model maps answers to four pet behavior axes and returns a type like SAPB or ICMT.</p>
          </article>
          <article className="step-card">
            <span>03</span>
            <h3>Unlock the report</h3>
            <p>Read the free overview, then pay with Stripe to receive the full report on-screen and by email.</p>
          </article>
        </div>
      </section>

      <section className="band muted" id="types">
        <div className="section-header">
          <p className="eyebrow">Type Library</p>
          <h2>16 pet personality archetypes</h2>
        </div>
        <div className="type-grid">
          {featuredTypes.map((profile) => (
            <article className="type-card" key={profile.type}>
              <Image
                src={profile.image}
                alt={`${profile.type} ${profile.name}`}
                width={92}
                height={92}
                unoptimized
              />
              <div>
                <strong>{profile.type}</strong>
                <h3>{profile.name}</h3>
                <p>{profile.tagline}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
