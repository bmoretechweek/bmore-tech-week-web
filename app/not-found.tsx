import Link from "next/link";

export default function NotFound() {
  return (
    <main className="plain-page" id="main" style={{ minHeight: "70vh", paddingTop: "7rem" }}>
      <section className="band-paper" style={{ minHeight: "70vh" }}>
        <div className="week-wrap">
          <p className="week-kicker">404</p>
          <h1 className="week-title">Let’s get you back to the week.</h1>
          <p className="week-lede">Explore the three days or find out how to sponsor Baltimore Tech Week.</p>
          <div className="week-actions">
            <Link className="week-btn" href="/#why-baltimore">
              Festival Guide
            </Link>
            <Link className="week-btn week-btn-ghost" href="/">
              Home
            </Link>
            <Link className="week-btn week-btn-ghost" href="/corporate">
              Become a Sponsor
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
