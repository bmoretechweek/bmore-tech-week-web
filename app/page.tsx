import { SaveDates } from "@/components/SaveDates";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HarborScene } from "@/components/HarborScene";
import { FestivalDays } from "@/components/FestivalDays";
import { site, passCoverage, ticketPrice, ticketUrl, ticketsSoonLabel } from "@/lib/site";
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
