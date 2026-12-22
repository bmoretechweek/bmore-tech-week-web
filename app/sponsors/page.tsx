import { pageMeta, site } from "@/lib/site";
import "@fontsource/space-grotesk/latin-600.css";

export const metadata = pageMeta(
  "/sponsors",
  "Sponsor",
  "Support Baltimore’s next generation of tech talent and introduce your organization to local students, founders and business owners.",
);

export default function SponsorsPage() {
  const form = process.env.SPONSOR_TALLY_URL?.trim() || "https://tally.so/r/aOGx1W";
  return (
    <main id="main" className="guide festival-guide">
      <div className="guide-inner sponsor-page">
        <p>{site.dates} · Baltimore, Maryland</p>
        <h1>Sponsor Baltimore Tech Week</h1>
        <p className="sponsor-intro">
          Help a student meet a future employer or a founder find a first customer.
          Put your organization behind three days of workshops, conversations and connections across Baltimore.
        </p>
        <a className="guide-button" href={form}>Apply for sponsorship</a>

        <section aria-labelledby="why-baltimore">
          <h2 id="why-baltimore">Why Baltimore?</h2>
          <div className="sponsor-facts">
            <div>
              <strong>140,000</strong>
              <p>College students call the Baltimore area home.</p>
              <a href="https://baltimorecollegetown.org/colleges-and-universities">Baltimore Collegetown Network</a>
            </div>
            <div>
              <strong>4.8% <span>vs. 3.4% nationally</span></strong>
              <p>Share of jobs in computing and mathematics in the Baltimore–Columbia–Towson metro area.</p>
              <a href="https://www.bls.gov/regions/mid-atlantic/news-release/2025/occupationalemploymentandwages_baltimore_20250507.htm">U.S. Bureau of Labor Statistics · May 2024</a>
            </div>
          </div>
        </section>

        <section aria-labelledby="sponsor-benefits">
          <h2 id="sponsor-benefits">How people discover your team</h2>
          <p>Students can follow your logo to your careers page. Local business owners can learn about your work through a festival email or social spotlight. On-site recognition can carry that introduction into 4MLK.</p>
          <p>Choose the visibility that fits your goals. We handle the promotion. No presentation or booth required.</p>
          <a className="guide-button" href={form}>Apply for sponsorship</a>
          <p>No payment is due when you apply.</p>
        </section>
      </div>
    </main>
  );
}
