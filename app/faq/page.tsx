import Link from "next/link";
import { HostBooking } from "@/components/HostBooking";
import { packages } from "@/lib/hosting";
import { closingVenue, hq, pageMeta, passCoverage, site, ticketPrice, ticketUrl, ticketsSoonLabel } from "@/lib/site";
import "@fontsource/space-grotesk/latin-600.css";

export const metadata = pageMeta("/faq", "Frequently Asked Questions", "Find answers about Baltimore Tech Week tickets, venues, accessibility, hosting and food partnerships.");

const email = <a href={`mailto:${site.email}`}>{site.email}</a>;
const questions = [
  ["Who can attend?", "Everyone is welcome. You don’t need a tech background."],
  ["Where are the events?", <>The April 27–28 main program is at <a href={hq.mapsUrl}>{hq.venue}, {hq.street}, {hq.cityLine}</a>. The April 28 closing celebration is at <a href={closingVenue.mapsUrl}>{closingVenue.name}</a>. We’ll announce the April 26 kickoff location separately.</>],
  ["What’s on the schedule?", <>The kickoff is April 26. Explore community-hosted events on April 27 and 28, then join the closing celebration on April 28. <Link href="/schedule">View the festival guide</Link>.</>],
  [`What’s included in the ${ticketPrice} pass?`, <>{passCoverage} Independent events are separate.</>],
  ["How do I get tickets?", ticketUrl ? <Link href="/tickets">Get your festival pass</Link> : <>{ticketsSoonLabel} <Link href="/tickets">Save the dates</Link>.</>],
  ["Do I need to RSVP separately?", "Check each event listing. Some hosts require an RSVP or a separate ticket, even if you have a festival pass."],
  ["How do I host an event?", <>Hosting starts at ${packages[0].price} for a private room at {hq.venue} for 45 minutes. <Link href="/partners#packages">Compare packages</Link> or <HostBooking className="faq-booking" label="book a hosting call" />.</>],
  ["Can I host at my own venue?", <>Yes. For $150, you manage the venue, programming, registration, and operations. We list and promote approved events. <Link href="/community-events">See community event details</Link>.</>],
  ["Can my business provide food or drinks?", <>Yes. <Link href="/partners#food">See food and beverage options and book a call</Link>.</>],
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
