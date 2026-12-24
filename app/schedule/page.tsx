import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FestivalDays } from "@/components/FestivalDays";
import { morningVenue, kickoffVenue, closingVenue, hq, pageMeta, site, ticketPricing, passCoverage } from "@/lib/site";
import "@fontsource/space-grotesk/latin-600.css";

export const metadata = pageMeta("/schedule", "Tech Week Guide", "Explore three days of workshops, career conversations and meetups across Baltimore. Find venues, directions and Tech Week passes for April 26–28, 2027.");

export default function FestivalGuide() {
  return (
    <main id="main" className="guide festival-guide">
      <div className="guide-inner">
        <h1>Tech Week Guide</h1>
        <p>{site.dates} · Baltimore, Maryland · All times Eastern</p>
        <p className="festival-welcome">Bring a question you’ve been trying to answer on your own. How do you get your first tech job? What should you build first? Spend three days in Baltimore talking it through with people who’ve done it.</p>
        <Link className="guide-button" href="/tickets">View Tech Week passes <ArrowUpRight aria-hidden="true" /></Link>
        <nav className="guide-actions" aria-label="Tech Week guide sections">
          <a href="#overview">Tech Week overview</a>
          <a href="#venue">Venues &amp; directions</a>
        </nav>
        <section id="overview">
          <h2>Your three-day experience</h2>
          <FestivalDays />
        </section>
        <section className="guide-index">
          <h2>Find your conversation</h2>
          <ul>
            <li>AI for small business marketing</li>
            <li>Everyday cybersecurity</li>
            <li>Getting your first tech job</li>
            <li>Building your first app</li>
            <li>Funding a startup</li>
            <li>Speed networking</li>
          </ul>
        </section>
        <section id="venue" aria-labelledby="venue-title">
          <h2 id="venue-title">Explore our venues</h2>
          <a className="festival-map" href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(morningVenue.street + ", Baltimore MD")}&waypoints=${encodeURIComponent(kickoffVenue.street + ", Baltimore MD|" + hq.street + ", Baltimore MD")}&destination=${encodeURIComponent(closingVenue.street + ", Baltimore MD")}`}>See all four stops in Google Maps <ArrowUpRight aria-hidden="true" /></a>
          <figure>
            <div className="venue-photos">
              <Image src="/images/4mlk-exterior.webp" width={1400} height={940} alt="The curved glass façade of 4MLK in downtown Baltimore" />
              <Image src="/images/4mlk-meeting.webp" width={760} height={500} alt="A glass-walled meeting room at 4MLK" />
              <Image src="/images/4mlk-lounge.webp" width={760} height={500} alt="People gathering by the windows in the Civic Lounge" />
            </div>
            <figcaption>4MLK, its meeting spaces and the Civic Lounge. Photos from <a href="https://www.4mlk.com/">4MLK</a>.</figcaption>
          </figure>
          <div className="venue-info" id="venue-4mlk">
            <div>
              <h3>Baltimore Tech Week headquarters at {hq.venue}</h3>
              <p>With talks, workshops and networking under one roof, you can go from a demo to a conversation with the person behind it in the Civic Lounge.</p>
            </div>
            <div>
              <strong>April 27–28 · 9 AM–5 PM</strong>
              <address>{hq.venue} · {hq.street}<br />{hq.cityLine}</address>
              <a className="guide-button" href={hq.mapsUrl}>Get directions <ArrowUpRight /></a>
            </div>
          </div>
        </section>
        <section className="guide-intro">
          <div>
            <h2>One pass. Three days.</h2>
            <p><strong>{ticketPricing}</strong></p>
            <p>{passCoverage}</p>
          </div>
          <Link className="guide-button" href="/tickets">View Tech Week passes <ArrowUpRight aria-hidden="true" /></Link>
        </section>
      </div>
    </main>
  );
}
