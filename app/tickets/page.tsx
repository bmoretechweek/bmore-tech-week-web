import { SaveDates } from "@/components/SaveDates";
import Link from "next/link";
import { closingVenue, hq, pageMeta, site, independentEvents, passCoverage, ticketPrice, ticketUrl, ticketsSoonLabel } from "@/lib/site";

export const metadata = pageMeta(
  "/tickets",
  "Tickets",
  `The ${ticketPrice} Baltimore Tech Week pass covers the April 26 kickoff, the main program on April 27–28, and the closing celebration. Independent events are separate.`,
);

export default function TicketsPage() {
  return (
    <main className="plain-page">
      <div className="week-wrap packs">
        <header className="packs-head" id="main">
          <h1>{ticketPrice} Festival Pass</h1>
          <p>{site.dates} · {site.where}<br />Main program April 27–28 at {hq.venue}<br />Closing celebration April 28 at <a className="underline" href={closingVenue.mapsUrl}>{closingVenue.name}</a></p>
          <p>{passCoverage}</p>
          <p>{independentEvents}</p>
        </header>

        {ticketUrl ? (
          <a className="week-btn" href={ticketUrl} target="_blank" rel="noreferrer">
            Get Tickets · {ticketPrice}
          </a>
        ) : (
          <div className="pack-waitlist">
            <p className="pack-waitlist-label">{ticketsSoonLabel}</p>
            <div className="week-actions">
              <SaveDates className="week-btn" />
              <Link className="week-btn week-btn-ghost" href="/schedule">Explore the festival guide</Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
