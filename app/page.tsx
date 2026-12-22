import { PassAction } from "@/components/PassAction";
import { HarborScene } from "@/components/HarborScene";
import { FestivalDays } from "@/components/FestivalDays";
import Image from "next/image";
import { foundingSupporters, site, ticketPricing } from "@/lib/site";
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
          <section id="why-baltimore" className="guide-intro">
            <div>
              <h2>One pass for all three days</h2>
              <p>{ticketPricing}</p>
            </div>
            <PassAction hero id="hero-list" />
          </section>

          <section id="schedule">
            <h2>Connect. Learn. Grow.</h2>
            <p>Baltimore Tech Week brings builders, founders, creatives, students and the tech-curious together for three days of learning, connection and discovery across Baltimore.</p>
            <FestivalDays preview />
          </section>
          {foundingSupporters.length > 0 && (
            <section className="festival-supporters">
              <h2>Festival partners</h2>
              <ul>{foundingSupporters.map(partner => (
                <li key={partner.name}>
                  {partner.logo ? <Image src={partner.logo} width={150} height={65} alt={partner.name} /> : partner.name}
                  <small>{partner.role}</small>
                </li>
              ))}</ul>
            </section>
          )}
        </div>
      </main>
    </>
  );
}
