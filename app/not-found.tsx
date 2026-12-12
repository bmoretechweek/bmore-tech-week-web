import Link from "next/link";

export default function NotFound() {
  return (
    <main className="plain-page" id="main" style={{ minHeight: "70vh", paddingTop: "7rem" }}>
      <section className="band-paper" style={{ minHeight: "70vh" }}>
        <div className="week-wrap">
          <p className="week-kicker">404</p>
          <h1 className="week-title">Let’s get you back to the week.</h1>
          <p className="week-lede">Find the event overview, share what you know, or explore ways to be part of Bmore Tech Week.</p>
          <div className="week-actions">
            <Link className="week-btn" href="/#why-baltimore">
              Why Baltimore
            </Link>
            <Link className="week-btn week-btn-ghost" href="/">
              Home
            </Link>
            <Link className="week-btn week-btn-ghost" href="/speak">
              Speak
            </Link>
            <Link className="week-btn week-btn-ghost" href="/corporate">
              Partner
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
