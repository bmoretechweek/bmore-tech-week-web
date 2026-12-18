import { SaveDates } from "@/components/SaveDates";
import Link from "next/link";
import { pageMeta, site, ticketUrl } from "@/lib/site";

export const metadata = pageMeta(
  "/tickets",
  "Tickets",
  `Ticket information for Baltimore Tech Week in Baltimore, ${site.dates}.`,
);

export default function TicketsPage() {
  return (
    <main className="plain-page">
      <div className="week-wrap packs">
        <header className="packs-head" id="main">
          <h1>Join Baltimore Tech Week</h1>
          <p>{site.dates} · {site.where}</p>
        </header>

        {ticketUrl ? (
          <a className="week-btn" href={ticketUrl} target="_blank" rel="noreferrer">
            Register for Baltimore Tech Week
          </a>
        ) : (
          <div className="pack-waitlist">
            <p className="pack-waitlist-label">Tickets are coming soon. Save April 26–28 while we get registration ready.</p>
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
