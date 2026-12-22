import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { independentEventFee } from "@/lib/hosting";
import { HostBoard } from "@/components/HostBoard";
import { hq, pageMeta, site } from "@/lib/site";

export const metadata = pageMeta("/partners", "Host a Session", "Help Baltimore residents discover career paths, learn practical skills, and connect with local resources. Host a session starting at $250.");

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
                <h1>Host a session <br />at {hq.venue}</h1>
                <p className="plain-lede">Teach a skill, meet potential customers or introduce your team to Baltimore talent. We provide the room, AV, microphones and promotion.</p>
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
                <li><strong>Choose a package</strong><p>Community Host is $250. Featured Host is $500 and includes dedicated promotion.</p></li>
                <li><strong>Pitch your session</strong><p>Share your topic, what people will learn and when you’re available on April 27 or 28.</p></li>
                <li><strong>Confirm your spot</strong><p>Once approved, pay to secure your time and send your speaker and session details.</p></li>
              </ol>
            </section>
            <p className="host-alternative">Have your own venue? <Link href="/community-events">Host a community event for {independentEventFee} <ArrowRight size={16} aria-hidden="true" /></Link></p>
          </header>
          <section className="partnership-section">
            <HostBoard />
            <div className="visit-notes">
            <h2>Hosting questions</h2>
            <details><summary>Can I choose a time?</summary><p>Request a preferred time on April 27 or 28. Featured Hosts receive priority scheduling. We’ll offer a time after review.</p></details>
            <details><summary>Who handles registration, equipment and promotion?</summary>
            <p>We coordinate the venue, scheduling, room setup, festival listing, and shared promotion. You bring your speakers, moderator, presentation, and branding. Manage session registration and promotion with us, and follow up only with people who opt in.</p>
            <p>Every room includes AV and microphones. Tell us about any additional equipment you need when you apply.</p></details>
            <details><summary>Can I demonstrate my product?</summary><p>Product demos should teach a skill. For workshops, describe what participants will practice and take home. For panels, we recommend up to three panelists and one moderator.</p></details>
            <details><summary>What if I need to cancel?</summary><p>Contact <a href={`mailto:${site.email}`}>{site.email}</a> with your organization, session and preferred date. Ask about cancellation terms before paying.</p></details>
            </div>
            <h2>One Host. One Opportunity.</h2>
            <p>Bring an opening, internship, training resource, or offer of mentorship to share with attendees.</p>
            <a className="underline" href={`mailto:${site.email}?subject=Hosting%20questions`}>Ask a question or request a call</a>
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
