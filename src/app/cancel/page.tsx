import Link from "next/link";

export default function CancelPage() {
  return (
    <main className="simple-page">
      <section className="message-panel">
        <p className="eyebrow">Checkout canceled</p>
        <h1>Checkout canceled</h1>
        <p>Your free quiz result is still saved in this browser. You can return to the result page and start checkout again.</p>
        <div className="hero-actions">
          <Link className="button primary" href="/result">Back to Result</Link>
          <Link className="button secondary" href="/quiz">Retake Test</Link>
        </div>
      </section>
    </main>
  );
}
