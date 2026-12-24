import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { HostBoard } from "@/components/HostBoard";
import { hq, pageMeta } from "@/lib/site";

export const metadata = pageMeta("/partners", "Host an Event", "Host an event at Baltimore Tech Week to meet potential customers, business partners and future hires. Share your expertise and introduce your work to new audiences.");

export default function PartnersPage() {
  const foodForm = process.env.FOOD_BEVERAGE_TALLY_URL?.trim() || "https://tally.so/r/laRA8X";
  return (
    <main className="plain-page partnership-page">
      <div className="page-top">
        <div className="week-wrap partnership-wrap">
          <header className="partnership-hero host-intro" id="main">
            <div className="host-opening">
              <div>
                <p className="week-kicker">Baltimore Tech Week · April 26–28, 2027</p>
                <h1>Connect with Baltimore’s tech community</h1>
                <p className="plain-lede">Host an event at Baltimore Tech Week to share your expertise and introduce your products, services or career opportunities to new audiences. We handle the venue at {hq.venue}, AV, branding and promotion so your team can focus on building relationships.</p>
                <div className="host-actions">
                  <a href="#packages">Compare packages <ArrowRight size={19} aria-hidden="true" /></a>
                  <p>Apply by <time dateTime="2027-02-14">February 14, 2027</time></p>
                </div>
              </div>
              <figure>
                <Image src="/images/4mlk-lounge.webp" alt="People gathering in the sunlit Civic Lounge at 4MLK" width={760} height={500} priority sizes="(max-width: 800px) 92vw, 44vw" />
                <figcaption>Civic Lounge, Baltimore · Photo by <a href="https://www.4mlk.com/">4MLK</a></figcaption>
              </figure>
            </div>
          </header>
          <section className="partnership-section" aria-labelledby="host-investment">
            <div className="host-investment">
              <div>
                <h2 id="host-investment">Who would you like to meet?</h2>
                <p className="mt-4">Plan your session around the conversation you want to continue after Tech Week.</p>
              </div>
              <div>
                <p><strong>Potential customers.</strong> Show a small business owner how your product or service solves a problem they face. Ask what would make it work better for them.</p>
                <p><strong>Future teammates.</strong> Walk students through a real project, let them try one of the tasks and show them how to apply for an opening.</p>
                <p><strong>Community partners.</strong> Bring local organizations together to compare the needs they see and identify people they can refer to one another.</p>
              </div>
            </div>
            <ul className="host-commitments">
              <li><strong>Product demos</strong></li>
              <li><strong>Hands-on workshops</strong></li>
              <li><strong>Expert talks</strong></li>
              <li><strong>Panels and roundtables</strong></li>
            </ul>
          </section>
          <section className="partnership-section">
            <HostBoard />
            <p>Hosting fees help cover planning and operations so Baltimore Tech Week can keep participation affordable.</p>
            <p>Be seen throughout Tech Week without hosting a session. <Link className="underline" href="/sponsors">Compare Silver ($500) and Gold ($1,000) sponsorships</Link></p>
            <p>Just want to attend? <Link className="underline" href="/tickets">See what your Tech Week pass includes</Link></p>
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
