import { SponsorBoard } from "@/components/SponsorBoard";
import { pageMeta, sponsorCallUrl } from "@/lib/site";

export const metadata = pageMeta(
  "Partner with Bmore Tech Week",
  "Reach the people building and investing in technology across Baltimore. Sponsor Bmore Tech Week and support the week’s curated program.",
);

export default function PartnershipPage() {
  return (
    <main className="plain-page partnership-page">
      <div className="page-top">
        <div className="week-wrap partnership-wrap">
          <header className="partnership-hero" id="main">
            <h1>Put your organization in the room where Baltimore tech connects.</h1>
            <p className="plain-lede">
              Bmore Tech Week is designed to bring founders, engineers, researchers, students, and investors together to explore technology and the opportunities it creates. Partner with us to support that work and stand alongside Baltimore’s builders.
            </p>
            <p className="partnership-proof">
              <strong>106,699</strong> regional tech jobs <span>·</span> <strong>5,050</strong> tech employers <span>·</span> <strong>$22.7B</strong> regional tech-sector impact
            </p>
            <p className="partnership-source">
              Baltimore-Columbia-Towson region. Source: <a href="https://www.comptia.org/en/resources/research/state-of-the-tech-workforce-2026/" target="_blank" rel="noreferrer">CompTIA, State of the Tech Workforce 2026</a>.
            </p>
          </header>

          <section className="partnership-section" aria-labelledby="sponsor-title">
            <div className="partnership-section-heading">
              <div>
                <p className="week-kicker">BRAND VISIBILITY</p>
                <h2 id="sponsor-title">Sponsor Bmore Tech Week</h2>
                <p className="plain-lede">
                  Support three days of technology, learning, and connection in Baltimore. Each sponsorship includes recognition across Bmore Tech Week channels and conference passes for your team.
                </p>
              </div>
            </div>
            <SponsorBoard />
            <a className="week-btn partnership-cta" href={sponsorCallUrl} target="_blank" rel="noreferrer">
              Discuss a sponsorship
            </a>
            <p className="partnership-note">
              Conference passes are for the April 27–28 conference and do not include separate partner events.
            </p>
          </section>

        </div>
      </div>
    </main>
  );
}
