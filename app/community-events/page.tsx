import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { pageMeta, sponsorCallUrl } from "@/lib/site";

export const metadata = pageMeta("/community-events", "Host a Community Event", "Run your own event in Baltimore City on April 26 or 27, 2027. Get a Community Calendar listing and promotion for $150.");

export default function CommunityEventsPage() {
  return (
    <main className="plain-page partnership-page">
      <div className="page-top">
        <div className="week-wrap partnership-wrap community-host">
          <header className="partnership-hero" id="main">
            <p className="week-kicker">Baltimore Tech Week · April 26–28, 2027</p>
            <h1>Host a Community Event</h1>
            <p className="plain-lede">You bring the venue and run the event. We’ll help people discover it on the Baltimore Tech Week Community Calendar.</p>
          </header>

          <article className="tier-card community-package">
            <h2 className="tier-name">Community Event Partner</h2>
            <p className="tier-price">$150 <span>per event</span></p>
            <ul className="tier-perks">
              <li>Official Community Calendar listing</li>
              <li>Your event description and registration link</li>
              <li>Promotion alongside other community events</li>
              <li>Recognition as a Baltimore Tech Week Community Event Partner</li>
            </ul>
            <a className="partnership-cta" href={sponsorCallUrl} target="_blank" rel="noopener noreferrer">
              Apply to Host a Community Event <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <small>Book a call to discuss your event. All events require Baltimore Tech Week approval.</small>
          </article>

          <section className="community-dates">
            <h2>Available dates</h2>
            <dl>
              <div><dt>Monday, April 26</dt><dd>Up to 10 community events until 5:00 PM</dd></div>
              <div><dt>Tuesday, April 27</dt><dd>Start at 5:00 PM or later</dd></div>
            </dl>
          </section>

          <section className="community-terms">
            <h2>What you’ll handle</h2>
            <div>
              <p>Secure a venue in <strong>Baltimore City, Maryland</strong> and manage programming, speakers, registration, staffing, and day-of operations.</p>
              <p>Build your event around <strong>Technology Creates Opportunity</strong>. You could host a founder meetup, a creative workshop, or a tech career conversation.</p>
              <div className="venue-prompt">
                <strong>Need a venue?</strong>
                <Link href="/partners#packages">
                  Explore hosting packages from $250
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
