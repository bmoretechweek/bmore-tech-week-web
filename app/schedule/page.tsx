import Link from "next/link";
import { FestivalDays } from "@/components/FestivalDays";
import { pageMeta, eventCategories, site } from "@/lib/site";
import "@fontsource/space-grotesk/latin-600.css";

export const metadata = pageMeta("/schedule", "Festival Guide", "Join the April 26 kickoff, explore community-hosted events on April 27–28, and celebrate the close of Baltimore Tech Week.");

export default function FestivalGuide() {
  return (
    <main id="main" className="guide festival-guide">
      <div className="guide-inner">
        <h1>Festival Guide</h1>
        <p>{site.dates} · {site.where}</p>
        <section id="schedule">
          <h2>Three days in Baltimore</h2>
          <FestivalDays />
          <p className="guide-note">We’ll add individual events as they’re confirmed.</p>
        </section>
        <section className="guide-index">
          <h2>Event topics</h2>
          <ul>{eventCategories.map(topic => <li key={topic}>{topic}</li>)}</ul>
        </section>
        <Link className="guide-button" href="/tickets">View ticket details</Link>
      </div>
    </main>
  );
}
