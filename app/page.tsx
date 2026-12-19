import { HostBooking } from "@/components/HostBooking";
import { SaveDates } from "@/components/SaveDates";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HarborScene } from "@/components/HarborScene";
import { HarborPrint } from "@/components/HarborPrint";
import { pillars, programmingTopics, site, independentEvents, passCoverage, ticketPrice, ticketUrl, ticketsSoonLabel } from "@/lib/site";
import "@fontsource/space-grotesk/latin-500.css";
import "@fontsource/space-grotesk/latin-600.css";

export const metadata = { alternates: { canonical: "/" } };

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
};

function TicketAction() {
  return ticketUrl ? (
    <Link className="guide-button" href="/tickets">Get Tickets <ArrowUpRight /></Link>
  ) : (
    <SaveDates className="guide-button" />
  );
}

const questions = [
  ["Do I need a background in tech?", "No. You can come to explore a first job in tech, try a tool for your business, or see how local teams build software."],
  ["Where can I find session times and venues?", <>The <a href="#schedule">festival guide</a> gives an overview of each day. Session times, speakers, and venue addresses are still to come.</>],
  ["How do I register for an independent event?", "Check the organizer’s event listing for prices and registration instructions. Even free events may require a reservation."],
  ["Who can I contact about accessibility or other questions?", <>Email <a href={`mailto:${site.email}`}>{site.email}</a>. If you’re asking about a specific event, include its name so we can help.</>],
] as const;

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
      <HarborScene />
      <main className="landing-page guide">
        <div className="guide-inner">
          <section id="why-baltimore" className="guide-intro">
            <div>
              <h2>{site.idea}</h2>
              <p>Baltimore Tech Week is a three-day festival of hands-on workshops, live demos, and conversations with the people building technology in Baltimore.</p>
              <p>Try a tool with someone who uses it at work. Ask a founder how they found their first customer. Meet a local educator who can help you choose a training program.</p>
            </div>
            <TicketAction />
          </section>

          <section id="schedule">
            <h2>Festival guide</h2>
            <div className="day-prints">
              {pillars.map(({ id, day, tagline, summary }, index) => (
                <article key={id}>
                  <time dateTime={`2027-04-${26 + index}`}>
                    <span>{day}</span>
                    <span>Apr</span>
                    <strong>{26 + index}</strong>
                    <HarborPrint day={index} />
                  </time>
                  <div>
                    <h3>{tagline}</h3>
                    <p>{summary}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="guide-note">We’ll add individual sessions as they’re confirmed.</p>
          </section>

          <section className="guide-index">
            <h2>Topics to explore</h2>
            <ul>{programmingTopics.map(topic => <li key={topic}>{topic}</li>)}</ul>
          </section>

          <section id="tickets" className="guide-tickets">
            <div>
              <h2>{ticketPrice} Festival Pass</h2>
              <p>{passCoverage}</p>
              <p>{independentEvents}</p>
              {!ticketUrl && <p><strong>{ticketsSoonLabel}</strong></p>}
            </div>
            {ticketUrl ? <TicketAction /> : (
              <a className="guide-button" href={site.instagram} target="_blank" rel="noreferrer">
                Ticket updates on Instagram <ArrowUpRight />
              </a>
            )}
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

          <section id="opportunities" className="guide-sponsors">
            <div>
              <h2>Host an event</h2>
              <p>What could you teach someone in one session? Bring a project, walk through a decision your team made, and leave time for questions.</p>
              <p><Link href="/partners"><u>Compare hosting options from $250</u></Link> or <Link href="/partners#food"><u>become a food and beverage partner</u></Link>.</p>
            </div>
            <HostBooking className="guide-button" />
          </section>
        </div>
      </main>
    </>
  );
}
