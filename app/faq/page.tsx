import Link from "next/link";
import { packages } from "@/lib/hosting";
import { independentEvents, pageMeta, passCoverage, site, ticketPrice, ticketUrl, ticketsSoonLabel } from "@/lib/site";
import "@fontsource/space-grotesk/latin-600.css";

export const metadata = pageMeta("/faq", "Frequently Asked Questions", "Find answers about Baltimore Tech Week tickets, venues, accessibility, hosting and food partnerships.");

const email = <a href={`mailto:${site.email}`}>{site.email}</a>;
const groups = [
  {
    title: "General information",
    questions: [
      ["When and where is Baltimore Tech Week?", <>Join us {site.dates} in {site.where}. The <Link href="/schedule">Festival Guide</Link> outlines each day. Session times, speakers, and venue addresses are still to come.</>],
      ["Do I need a background in tech?", "No. You’re welcome whether you’re exploring your first tech job, trying a tool for your business, or looking to meet other people who build things in Baltimore."],
    ],
  },
  {
    title: "Tickets & registration",
    questions: [
      [`What does the ${ticketPrice} festival pass cover?`, passCoverage],
      ["How do I get a pass?", ticketUrl ? <Link href="/tickets">Get your festival pass</Link> : <>{ticketsSoonLabel} Check the <Link href="/tickets">tickets page</Link> for availability.</>],
      ["Do I need to register for independent events?", <>{independentEvents} Check the organizer’s listing before you go. Even free events may require a reservation.</>],
    ],
  },
  {
    title: "Planning your visit",
    questions: [
      ["Where can I park or catch public transit?", "Parking and transit options depend on the venue. We’re still confirming locations. For independent events, check the organizer’s listing for directions."],
      ["How can I ask about accessibility?", <>Email {email} with the event you’re interested in and any questions about access or accommodations.</>],
    ],
  },
  {
    title: "Hosting an event",
    questions: [
      ["How much does it cost to host?", <>Hosting options are {packages.map(p => `${p.name} ($${p.price.toLocaleString("en-US")})`).join(", ")}. Each includes a room, calendar listing, and shared promotion.</>],
      ["How do I request a time?", <>Visit <Link href="/partners#apply">Host an Event</Link> to compare rooms. When online requests are open, choose a package and available time, submit your proposal, then schedule a planning call. If requests are closed, use the booking link to talk with us directly.</>],
      ["Does choosing a time confirm my event?", "No. Your request holds the time for review. The planning call is separate from the event itself. Wait for confirmation from our team before announcing your event."],
    ],
  },
  {
    title: "Food & beverage partners",
    questions: [
      ["What can my business contribute?", "We welcome coffee, pastries, catered lunches, snacks, water, juice, and product samples."],
      ["How do I arrange a contribution?", <>Use the <Link href="/partners#food">food and beverage booking link</Link> to schedule a call. Bring an estimate of how many people you can serve and when you can deliver.</>],
    ],
  },
] as const;

export default function FAQPage() {
  return (
    <main id="main" className="guide festival-guide">
      <div className="guide-inner faq-content">
        <h1>Frequently asked questions</h1>
        {groups.map(({ title, questions }) => (
          <section className="guide-faq" key={title}>
            <h2>{title}</h2>
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </section>
        ))}
        <section className="guide-faq">
          <h2>Still have questions?</h2>
          <p>Contact us at {email}.</p>
        </section>
      </div>
    </main>
  );
}
