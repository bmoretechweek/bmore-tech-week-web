import Link from "next/link";
import { FestivalDays } from "@/components/FestivalDays";
import { pageMeta, programmingTopics, site } from "@/lib/site";
import "@fontsource/space-grotesk/latin-600.css";

export const metadata = pageMeta("/schedule", "Festival Guide", "Plan your three days at Baltimore Tech Week. Explore daily highlights and topics.");

export default function FestivalGuide() {
  return (
    <main id="main" className="guide festival-guide">
      <div className="guide-inner">
        <h1>Festival Guide</h1>
        <p>{site.dates} · {site.where}</p>
        <section id="schedule">
          <h2>Three days in Baltimore</h2>
          <FestivalDays />
          <p className="guide-note">We’ll add individual sessions as they’re confirmed.</p>
        </section>
        <section className="guide-index">
          <h2>Topics to explore</h2>
          <ul>{programmingTopics.map(topic => <li key={topic}>{topic}</li>)}</ul>
        </section>
        <Link className="guide-button" href="/tickets">View ticket details</Link>
      </div>
    </main>
  );
}
