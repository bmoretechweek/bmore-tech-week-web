import { HarborPrint } from "@/components/HarborPrint";
import { ArrowRight, BriefcaseBusiness, Route, Rocket, Store, CodeXml, Compass } from "lucide-react";
import { PassAction } from "@/components/PassAction";
import { HarborScene } from "@/components/HarborScene";
import Link from "next/link";
import Image from "next/image";
import { site, studentPrice, ticketPrice } from "@/lib/site";
import "@fontsource/space-grotesk/latin-500.css";
import "@fontsource/space-grotesk/latin-600.css";

export const metadata = { alternates: { canonical: "/" } };

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
      <HarborScene />
      <main className="landing-page guide">
        <div className="guide-inner">
          <section className="audience" aria-labelledby="audience-title">
            <h2 id="audience-title">What will you take home from Baltimore Tech Week?</h2>
            <div className="festival-columns">
              <article>
                <BriefcaseBusiness size={28} strokeWidth={1.7} aria-hidden="true" />
                <h3>Your first step into tech</h3>
                <p>Curious about cybersecurity? Hear what the work involves, then ask a speaker which skills to practice before you apply.</p>
              </article>
              <article>
                <Route size={28} strokeWidth={1.7} aria-hidden="true" />
                <h3>A plan for switching careers</h3>
                <p>Bring your career questions to lunch. Talk through when a certification helps and how to make your current experience count.</p>
              </article>
              <article>
                <Rocket size={28} strokeWidth={1.7} aria-hidden="true" />
                <h3>A clearer idea of what to build</h3>
                <p>Hear how a Baltimore founder turned a personal interest into an app. Ask what made the first version and what could wait.</p>
              </article>
              <article>
                <Store size={28} strokeWidth={1.7} aria-hidden="true" />
                <h3>AI ideas for your business</h3>
                <p>Bring a product you want to promote. Explore how to use AI to turn one customer question into a week of marketing ideas.</p>
              </article>
              <article>
                <CodeXml size={28} strokeWidth={1.7} aria-hidden="true" />
                <h3>New people to build with</h3>
                <p>Pitch a project in a speed networking roundtable. Keep the conversation going over coffee with someone who shares your interests.</p>
              </article>
              <article>
                <Compass size={28} strokeWidth={1.7} aria-hidden="true" />
                <h3>A way in, even if you come solo</h3>
                <p>Meet someone at Monday’s kickoff, try a workshop together at 4MLK and catch up at the closing party at Unity.</p>
              </article>
            </div>
          </section>
        </div>
        <section id="passes" className="festival-pass" aria-labelledby="pass-heading">
          <HarborPrint day={2} />
          <div className="guide-inner">
            <h2 id="pass-heading">Three days to find your people.</h2>
            <p>Meet someone at NOLA on Monday. Try a workshop together at 4MLK. By Wednesday’s party at Unity, you’ll have someone to look for when you walk in. One pass covers all three days.</p>
            <dl className="pass-rates">
              <div><dt>General admission</dt><dd>{ticketPrice}</dd></div>
              <div><dt>Student</dt><dd>{studentPrice}</dd></div>
            </dl>
            <PassAction hero id="hero-list" />
          </div>
        </section>
        <section className="guide-inner home-host" aria-labelledby="home-host-heading">
          <figure>
            <Image src="/images/4mlk-lounge.webp" alt="People gathering in the Civic Lounge at 4MLK" width={760} height={500} sizes="(max-width: 760px) 90vw, 36rem" />
            <figcaption>Photo by <a href="https://www.4mlk.com/">4MLK</a></figcaption>
          </figure>
          <div>
            <h2 id="home-host-heading">Meet your next customer, business partner or teammate</h2>
            <p>Host a Baltimore Tech Week event to connect directly with Baltimore’s tech community. Teach a skill, introduce a service or let people try your product and tell you what they think.</p>
            <strong>Hosting starts at $250.</strong>
            <Link className="guide-button" href="/partners">Explore hosting options <ArrowRight aria-hidden="true" /></Link>
          </div>
        </section>
      </main>
    </>
  );
}
