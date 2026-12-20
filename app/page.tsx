import { SaveDates } from "@/components/SaveDates";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HarborScene } from "@/components/HarborScene";
import { FestivalDays } from "@/components/FestivalDays";
import { hq, site, passCoverage, ticketPrice, ticketUrl, ticketsSoonLabel } from "@/lib/site";
import "@fontsource/space-grotesk/latin-500.css";
import "@fontsource/space-grotesk/latin-600.css";

export const metadata = { alternates: { canonical: "/" } };

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
};

function TicketAction() {
  return ticketUrl ? (
    <Link className="guide-button" href="/tickets">Get Tickets <ArrowUpRight /></Link>
  ) : (
    <SaveDates className="guide-button" />
  );
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
      <HarborScene />
      <main className="landing-page guide">
        <div className="guide-inner">
          <section id="why-baltimore" className="guide-intro">
            <div>
              <span className="intro-date">{site.dates}</span>
              <h2>What could you do with tech?</h2>
              <p>Looking for your first tech job or a better way to run your business? Meet people in Baltimore who’ve taken that step and hear how they did it.</p>
            </div>
            <TicketAction />
          </section>

          <section id="venue" aria-labelledby="venue-title">
            <h2 id="venue-title">Three days. One city. One home for Baltimore tech.</h2>
            <figure>
              <div className="venue-photos">
                <Image src="/images/4mlk-exterior.webp" width={1400} height={940} alt="The curved glass façade of 4MLK in downtown Baltimore" />
                <Image src="/images/4mlk-meeting.webp" width={760} height={500} alt="A glass-walled meeting room at 4MLK" />
                <Image src="/images/4mlk-lounge.webp" width={760} height={500} alt="People gathering by the windows in the Civic Lounge" />
              </div>
              <figcaption>4MLK, its meeting spaces and the Civic Lounge. Photos from <a href="https://www.4mlk.com/">4MLK</a>.</figcaption>
            </figure>
            <div className="venue-info">
              <div>
                <h3>Planned Baltimore Tech Week headquarters at {hq.venue}</h3>
                <p>After Monday’s kickoff, we plan to gather at {hq.venue} in downtown Baltimore on April 27–28 for talks, workshops and demos. Between sessions, grab coffee in the Civic Lounge and catch up with someone you met in a workshop.</p>
                <Link href="/partners">Explore sponsorship opportunities</Link>
              </div>
              <div>
                <strong>{site.dates}</strong>
                <address>{hq.venue} · {hq.street}<br />{hq.cityLine}</address>
                <a className="guide-button" href={hq.mapsUrl}>Get directions <ArrowUpRight /></a>
              </div>
            </div>
          </section>

          <section id="schedule">
            <h2>Three days in Baltimore</h2>
            <FestivalDays />
            <p className="guide-note"><Link href="/schedule"><u>Explore the festival guide</u></Link></p>
          </section>

          <section id="tickets" className="guide-tickets">
            <div>
              <h2>{ticketPrice} Festival Pass</h2>
              <p>{passCoverage}</p>
              {!ticketUrl && <p><strong>{ticketsSoonLabel}</strong></p>}
            </div>
            <Link className="guide-button" href="/tickets">Ticket details <ArrowUpRight /></Link>
          </section>

        </div>
      </main>
    </>
  );
}
