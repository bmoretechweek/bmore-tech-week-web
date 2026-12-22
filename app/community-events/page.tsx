import { independentEventFee, independentEventUrl } from "@/lib/hosting";
import { HostBooking } from "@/components/HostBooking";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/community-events", "Host a Community Event", `Run your own event in Baltimore City on Tuesday, April 27, 2027, starting at 5 PM or later. Get a Community Calendar listing and promotion for ${independentEventFee}.`);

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

          <section className="community-dates">
            <h2>Event date</h2>
            <dl>
              <div><dt>Tuesday, April 27</dt><dd>Start at 5:00 PM or later</dd></div>
            </dl>
          </section>

          <article className="tier-card community-package">
            <h2 className="tier-name">Community Event Partner</h2>
            <p className="tier-price">{independentEventFee} <span>per event</span></p>
            <ul className="tier-perks">
              <li>Official Community Calendar listing</li>
              <li>Your event description and registration link</li>
              <li>Shared social media promotion and digital graphics</li>
              <li>Recognition as a Baltimore Tech Week Community Event Partner</li>
            </ul>
            {independentEventUrl && (
              <HostBooking href={independentEventUrl} className="partnership-cta" label="Apply to Host a Community Event" />
            )}
            <small>Applying is free. The listing fee is due only after approval.</small>
          </article>

          <section className="community-terms">
            <h2>What you’ll handle</h2>
            <div>
              <p>Secure a venue in <strong>Baltimore City, Maryland</strong> and manage programming, speakers, registration, safety, staffing, and day-of operations.</p>
              <p>You can offer free or paid admission and keep your ticket revenue. Guests don’t need a festival pass.</p>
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
