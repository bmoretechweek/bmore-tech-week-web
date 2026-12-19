import { SaveDates } from "@/components/SaveDates";
import Link from "next/link";
import { pageMeta, site, independentEvents, passCoverage, ticketPrice, ticketUrl, ticketsSoonLabel } from "@/lib/site";

export const metadata = pageMeta(
  "/tickets",
  "Tickets",
  `Baltimore Tech Week’s ${ticketPrice} pass includes April 27–28, the kickoff and closing events. Independent events may be free or paid.`,
);

export default function TicketsPage() {
  return (
    <main className="plain-page">
      <div className="week-wrap packs">
        <header className="packs-head" id="main">
          <h1>{ticketPrice} Festival Pass</h1>
          <p>{site.dates} · {site.where}</p>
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
              <Link className="week-btn week-btn-ghost" href="/#schedule">Preview the Three Days</Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
