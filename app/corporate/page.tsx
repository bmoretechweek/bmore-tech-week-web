import { sponsorTierCopy } from "@/lib/involve";
import { SponsorBoard } from "@/components/SponsorBoard";
import { pageMeta, sponsorCallUrl } from "@/lib/site";

export const metadata = pageMeta(
  "Partner with Baltimore Tech Week",
  "Reach the people building and investing in technology across Baltimore. Sponsor Baltimore Tech Week and support the festival’s talks and workshops.",
);

export default function PartnershipPage() {
  return (
    <main className="plain-page partnership-page">
      <div className="page-top">
        <div className="week-wrap partnership-wrap">
          <header className="partnership-hero" id="main">
            <h1>Sponsor Baltimore Tech Week</h1>
            <p className="plain-lede">
              Meet Baltimore’s tech community April 26–28, 2027. Your sponsorship helps fund workshops, talks, and gatherings where students, founders, and tech professionals learn from each other.
            </p>
          </header>

          <section className="partnership-section" aria-labelledby="sponsor-title">
            <div className="partnership-section-heading">
              <div>
                <h2 id="sponsor-title">Founding sponsor packages</h2>
                <p className="plain-lede">
                  Packages start at {sponsorTierCopy[0].price}. Every sponsor receives a logo placement, a public thank-you, and at least one pass for April 27–28. Separate partner events are excluded.
                </p>
              </div>
            </div>
            <SponsorBoard />
            <a className="week-btn partnership-cta" href={sponsorCallUrl} target="_blank" rel="noreferrer">
              Book a Sponsorship Call
            </a>
          </section>

        </div>
      </div>
    </main>
  );
}
