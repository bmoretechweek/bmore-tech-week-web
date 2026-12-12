import { ScheduleBoard } from "@/components/ScheduleBoard";
import { pageMeta, site, ticketsSoonLabel } from "@/lib/site";

export const metadata = pageMeta(
  "The week at a glance",
  `See what Bmore Tech Week is shaping up to be, ${site.dates} in Baltimore. Detailed sessions will be announced as they’re confirmed.`,
);

export default function SchedulePage() {
  return (
    <main className="plain-page schedule-page">
      <header className="plain-hero" id="main">
        <div className="week-wrap schedule-intro">
          <div>
            <h1>The week at a glance</h1>
          </div>
        </div>
      </header>

      <div className="plain-body">
        <div className="week-wrap">
          <p className="home-speakers-note">We’re confirming speakers and workshops. Sessions will appear here as they’re set.</p>
          <ScheduleBoard />

          <div className="week-actions">
            <button type="button" className="week-btn week-btn-closed" disabled>
              {ticketsSoonLabel}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
