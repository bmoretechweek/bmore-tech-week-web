import { roomLimits } from "@/lib/session-times";
import Link from "next/link";
import { independentEventFee, packages } from "@/lib/hosting";
import { closingVenue, morningVenue, kickoffVenue, hq, pageMeta, passCoverage, site, ticketPrice, studentPrice, studentPolicy } from "@/lib/site";
import "@fontsource/space-grotesk/latin-600.css";

export const metadata = pageMeta("/faq", "Frequently Asked Questions", "Find answers about Baltimore Tech Week tickets, venues, accessibility, hosting and food partnerships.");

const email = <a href={`mailto:${site.email}`}>{site.email}</a>;
const questions = [
  ["Who can attend?", "Students, job seekers, founders, and business owners are welcome. You don’t need a tech background."],
  ["Where are the events?", <>The April 27–28 main program is at <a href={hq.mapsUrl}>{hq.venue}, {hq.street}, {hq.cityLine}</a>. The April 28 closing celebration is at <a href={closingVenue.mapsUrl}>{closingVenue.name}</a>, {closingVenue.time}. On April 26, drop in at <a href={morningVenue.mapsUrl}>{morningVenue.name}</a> for free coworking from 9 AM to 2 PM. The evening kickoff is at <a href={kickoffVenue.mapsUrl}>{kickoffVenue.name}</a>, {kickoffVenue.time}.</>],
  ["What’s on the schedule?", <>Monday starts with free coworking and an evening kickoff. Tuesday and Wednesday feature talks, workshops, panels and roundtables. The Wednesday closing celebration is cocktail attire. <Link href="/schedule">View the festival guide</Link>.</>],
  [`What’s included in the ${ticketPrice} general or ${studentPrice} student pass?`, <>{passCoverage} Independent events are separate.</>],
  ["How do I get tickets?", <Link key="tickets" href="/tickets">View passes and pricing</Link>],
  ["Who qualifies for the student pass?", studentPolicy],
  ["Do I need to RSVP separately?", "Check each event listing. Some hosts require an RSVP or a separate ticket, even if you have a festival pass."],
  ["How do I host an event?", <>Hosting starts at ${packages[0].price} for a private room at {hq.venue}. {roomLimits} <Link href="/partners#packages">Compare packages and apply</Link>.</>],
  ["Can I host at my own venue?", <>Yes. Host in Baltimore City on Tuesday, April 27, starting at 5 PM or later. Apply for free and pay {independentEventFee} after approval for the listing and promotion. <Link href="/community-events">See community event details</Link>.</>],
  ["Can my business provide food or drinks?", <>Yes. <Link href="/partners#food">Explore food and beverage partnerships</Link>.</>],
] as const;

export default function FAQPage() {
  return (
    <main id="main" className="guide festival-guide">
      <div className="guide-inner faq-content">
        <h1>Frequently asked questions</h1>
        <p>{site.dates} · {site.where}</p>
        <div className="guide-faq">
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <div className="faq-answer">{answer}</div>
            </details>
          ))}
        </div>
        <p className="faq-contact">Questions or accessibility requests? Email {email}.</p>
      </div>
    </main>
  );
}
