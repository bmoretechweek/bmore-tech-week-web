import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { HostBoard } from "@/components/HostBoard";
import { hq, pageMeta } from "@/lib/site";

export const metadata = pageMeta("/partners", "Host an Event", "Host a workshop, give a product demo or lead a conversation at Baltimore Tech Week. Hosting at 4MLK starts at $250.");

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
                <h1>Host an event <br />at {hq.venue}</h1>
                <p className="plain-lede">Show a small business owner how your product works or walk a student through a real project on your team. Keep the conversation going over coffee at 4MLK. We provide the room, AV, microphones and promotion.</p>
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
            <section aria-labelledby="host-process">
              <h2 id="host-process">How it works</h2>
              <ol className="host-steps">
                <li><strong>Choose a package</strong><p>Compare Community Host, Signature Host and Presenting Host to find the right fit for your event.</p></li>
                <li><strong>Describe your event</strong><p>Share your topic, what people will learn and when you’re available on April 27 or 28.</p></li>
                <li><strong>Confirm your spot</strong><p>Once approved, pay to secure your time and send your speaker and session details.</p></li>
              </ol>
            </section>
          </header>
          <section className="partnership-section" aria-labelledby="host-investment">
            <div className="host-investment">
              <div>
                <h2 id="host-investment">More Than a Hosting Fee. An Investment in Baltimore.</h2>
                <p className="mt-4"><strong>Baltimore Tech Week is built with the community, for the community.</strong></p>
              </div>
              <div>
                <p>Our goal is to create a sustainable model that doesn’t rely solely on sponsorships. Hosting fees help support the planning, operations, and resources needed to bring Baltimore Tech Week to life while keeping participation affordable.</p>
                <p>Whether through time, expertise, resources, or financial support, everyone brings something to the table. Together, we’re creating opportunities for Baltimore.</p>
                <p><strong>Technology Creates Opportunity.</strong></p>
              </div>
            </div>
            <ul className="host-commitments">
              <li><strong>Affordable Participation</strong></li>
              <li><strong>Shared Investment</strong></li>
              <li><strong>Community Impact</strong></li>
              <li><strong>Long-Term Sustainability</strong></li>
            </ul>
          </section>
          <section className="partnership-section">
            <HostBoard />
            <p>Just want to attend? <Link className="underline" href="/tickets">See what your festival pass includes</Link></p>
          </section>
          <section className="partnership-section food-partners" id="food" aria-labelledby="food-heading">
            <div className="food-photo">
              <Image src="/images/coffee-croissants.jpg" alt="Coffee and fresh pastries on a wooden tray" fill sizes="(max-width: 760px) 92vw, (max-width: 1280px) 42vw, 520px" />
            </div>
            <div>
              <p className="week-kicker">Food &amp; Beverage Partners</p>
              <h2 id="food-heading">Help fuel Baltimore Tech Week</h2>
              <p className="food-intro">Bring a taste of your restaurant, café, or bakery to the festival. We’re also looking for local brands to share drinks between sessions.</p>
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
