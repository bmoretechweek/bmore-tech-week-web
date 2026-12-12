import Link from "next/link";
import { HarborScene } from "@/components/HarborScene";

export default function Home() {
  return (
    <>
      <HarborScene />
      <main className="landing-page">
        <section className="landing-overview" id="why-baltimore" aria-labelledby="about-title">
          <div className="week-wrap">
            <div className="landing-overview-grid">
              <div className="landing-introduction">
                <h2 id="about-title">Baltimore is building what’s next.</h2>
                <p>
                  The Baltimore region has a deep tech workforce and companies working across cybersecurity, AI, health, software, and more. Bmore Tech Week is a chance to meet the people behind that work, see where new opportunities are taking shape, and find where you can help them grow.
                </p>
                <div className="landing-audience">
                  <p className="landing-room-label">Who this week is for</p>
                  <p>Founders <span>·</span> Engineers <span>·</span> Investors <span>·</span> Researchers <span>·</span> Students</p>
                </div>
              </div>
              <div>
                <ul className="landing-stats" aria-label="Baltimore regional technology economy">
                  <li><strong>106,699</strong><span>Tech jobs across the Baltimore-Columbia-Towson region</span></li>
                  <li><strong>5,050</strong><span>Tech employers across the region</span></li>
                  <li><strong>$22.7B</strong><span>Estimated direct impact of the region’s tech sector</span></li>
                </ul>
                <p className="landing-source">
                  Regional figures for the Baltimore-Columbia-Towson metro. Source: <a href="https://www.comptia.org/en/resources/research/state-of-the-tech-workforce-2026/" target="_blank" rel="noreferrer">CompTIA, State of the Tech Workforce 2026</a>.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="landing-invitation" id="opportunities" aria-labelledby="opportunities-title">
          <div className="week-wrap landing-invitation-grid">
            <div className="landing-ways">
              <p className="landing-kicker">Partner with us</p>
              <h2 id="opportunities-title">Back Baltimore’s next tech story.</h2>
              <p className="landing-partner-copy">
                Bmore Tech Week brings the region’s builders, companies, and investors together. Help create the room where new relationships and opportunities can take shape.
              </p>
              <Link className="landing-partner-link" href="/corporate">
                Explore partnership <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
