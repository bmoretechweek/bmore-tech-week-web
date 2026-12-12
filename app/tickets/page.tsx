import { pageMeta, site, ticketUrl } from "@/lib/site";

export const metadata = pageMeta(
  "Tickets",
  `Ticket information for Bmore Tech Week in Baltimore, ${site.dates}.`,
);

export default function TicketsPage() {
  return (
    <main className="plain-page">
      <div className="week-wrap packs">
        <header className="packs-head" id="main">
          <h1>Tickets</h1>
          <p>Ticket details will be posted here when registration opens.</p>
        </header>

        {ticketUrl ? (
          <a className="week-btn" href={ticketUrl} target="_blank" rel="noreferrer">
            Register for Bmore Tech Week
          </a>
        ) : (
          <div className="pack-waitlist">
            <p className="pack-waitlist-label">Registration details will be announced closer to the event.</p>
          </div>
        )}
      </div>
    </main>
  );
}
