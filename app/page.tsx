import { SaveDates } from "@/components/SaveDates";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HarborScene } from "@/components/HarborScene";
import { HarborPrint } from "@/components/HarborPrint";
import { pillars, programmingTopics, site, ticketUrl } from "@/lib/site";
import "@fontsource/space-grotesk/latin-500.css";
import "@fontsource/space-grotesk/latin-600.css";
import { sponsorTierCopy } from "@/lib/involve";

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

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
      <HarborScene />
      <main className="landing-page guide">
        <div className="guide-inner">
          <section id="why-baltimore" className="guide-intro">
            <div>
              <h2>Three Days. One&nbsp;City. All&nbsp;Things&nbsp;Tech.</h2>
              <p>Baltimore Tech Week is a three-day festival for anyone curious about technology. Build something in a workshop, ask a founder how they got started, or meet your next collaborator over coffee.</p>
            </div>
            <TicketAction />
          </section>

          <section id="schedule">
            <h2>What’s happening each day</h2>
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
            <p className="guide-note">Full schedule and speakers coming soon.</p>
          </section>

          <section className="guide-index">
            <h2>Topics to explore</h2>
            <ul>{programmingTopics.map(topic => <li key={topic}>{topic}</li>)}</ul>
          </section>

          <section id="opportunities" className="guide-sponsors">
            <div>
              <h2>Become a founding sponsor</h2>
              <p>Introduce your organization to Baltimore’s founders, students, and tech professionals. Packages start at {sponsorTierCopy[0].price} and include your logo on the sponsor page and a festival pass for April 27–28.</p>
            </div>
            <Link className="guide-button" href="/corporate">Compare Packages <ArrowUpRight /></Link>
          </section>

          <section id="tickets" className="guide-tickets">
            <div>
              <h2>{ticketUrl ? "Join Baltimore Tech Week" : "Tickets are coming soon"}</h2>
              <p>{ticketUrl ? site.dates : "Follow Baltimore Tech Week for ticket announcements and the full lineup."}</p>
            </div>
            {ticketUrl ? <TicketAction /> : (
              <a className="guide-button" href={site.instagram} target="_blank" rel="noreferrer">
                Follow on Instagram <ArrowUpRight />
              </a>
            )}
          </section>
        </div>
      </main>
    </>
  );
}
