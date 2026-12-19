import Link from "next/link";
import { FestivalDays } from "@/components/FestivalDays";
import { pageMeta, programmingTopics, site } from "@/lib/site";
import "@fontsource/space-grotesk/latin-600.css";

export const metadata = pageMeta("/schedule", "Festival Guide", "Plan your three days at Baltimore Tech Week. Explore daily highlights, topics and frequently asked questions.");

const questions = [
  ["Do I need a background in tech?", "No. You can come to explore a first job in tech, try a tool for your business, or see how local teams build software."],
  ["Where can I find session times and venues?", <>The <a href="#schedule">festival guide</a> gives an overview of each day. Session times, speakers, and venue addresses are still to come.</>],
  ["How do I register for an independent event?", "Check the organizer’s event listing for prices and registration instructions. Even free events may require a reservation."],
  ["Who can I contact about accessibility or other questions?", <>Email <a href={`mailto:${site.email}`}>{site.email}</a>. If you’re asking about a specific event, include its name so we can help.</>],
] as const;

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
        <section id="faq" className="guide-faq" aria-labelledby="faq-title">
          <h2 id="faq-title">Frequently asked questions</h2>
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>
        <Link className="guide-button" href="/tickets">View ticket details</Link>
      </div>
    </main>
  );
}
