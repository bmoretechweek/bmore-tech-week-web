import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { HostBoard } from "@/components/HostBoard";
import { hostAndSponsorDeadline, pageMeta, site } from "@/lib/site";

export const metadata = pageMeta("/partners", "Host a Session at Baltimore Tech Week", `Lead a session at Baltimore Tech Week. Compare Community, Signature and Presenting Host packages starting at $250. Apply by ${hostAndSponsorDeadline.label}.`);

export default function PartnersPage() {
  const foodForm = process.env.FOOD_BEVERAGE_TALLY_URL?.trim() || "https://tally.so/r/laRA8X";
  return (
    <main className="plain-page partnership-page">
      <div className="page-top">
        <div className="week-wrap partnership-wrap">
          <header className="partnership-hero host-intro" id="main">
            <div className="host-opening">
              <div>
                <p className="week-kicker">Baltimore Tech Week · {site.dates}</p>
                <h1>Host a session at Baltimore Tech Week</h1>
                <p className="plain-lede">Every package includes a 30-minute session in a dedicated room, with AV and microphones.</p>
                <div className="host-actions">
                  <a href="#packages">Compare packages <ArrowRight size={19} aria-hidden="true" /></a>
                  <p>Apply by <time dateTime={hostAndSponsorDeadline.date}>{hostAndSponsorDeadline.label}</time></p>
                </div>
              </div>
              <figure>
                <Image src="/images/4mlk-lounge.webp" alt="People gathering in the sunlit Civic Lounge at 4MLK" width={760} height={500} priority sizes="(max-width: 900px) 90vw, 44vw" />
                <figcaption>Civic Lounge, Baltimore · Photo by <a href="https://www.4mlk.com/">4MLK</a></figcaption>
              </figure>
            </div>
          </header>
          <section className="partnership-section">
            <HostBoard />
          </section>
          <section className="partnership-section food-partners" id="food" aria-labelledby="food-heading">
            <div className="food-photo">
              <Image src="/images/coffee-croissants.jpg" alt="Coffee and fresh pastries on a wooden tray" fill sizes="(max-width: 760px) 92vw, (max-width: 1280px) 42vw, 520px" />
            </div>
            <div>
              <p className="week-kicker">Food &amp; Beverage Partners</p>
              <h2 id="food-heading">Help fuel Baltimore Tech Week</h2>
              <p className="food-intro">Bring a taste of your restaurant, café, or bakery to Tech Week. We’re also looking for local brands to share drinks between sessions.</p>
              <ul className="food-options">
                <li><strong>Breakfast</strong> Coffee, tea, and pastries</li>
                <li><strong>Lunch</strong> Boxed meals or catering</li>
                <li><strong>Breaks</strong> Snacks, water, juice, or samples</li>
              </ul>
              <p className="food-note">Let’s talk about what you can bring, how many people you can serve, and when.</p>
              <a className="partnership-cta" href={foodForm}>
                Send a food or beverage proposal
              </a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
