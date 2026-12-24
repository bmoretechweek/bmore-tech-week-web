import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { HarborPrint } from "@/components/HarborPrint";
import { pageMeta, site } from "@/lib/site";
import "@fontsource/space-grotesk/latin-600.css";
import styles from "./sponsors.module.css";

const sponsorUrl = "https://getwicon.com/bmoretechweekevents/get-involved?type=sponsor";

export const metadata = pageMeta(
  "/sponsors",
  "Sponsor Baltimore Tech Week",
  "Invest in Baltimore’s talent, small businesses and emerging founders. Sponsor Tech Week without hosting a session. Silver is $500 and Gold is $1,000.",
);

const tiers = [
  {
    name: "Silver",
    price: "$500",
    message: "Show your support for local talent.",
    benefits: [
      "Your logo and a link to your website on the Tech Week site",
      "Your logo on Tech Week signage",
      "A thank-you in a group social post featuring our sponsors",
    ],
  },
  {
    name: "Gold",
    price: "$1,000",
    message: "Be seen throughout Tech Week.",
    benefits: [
      "Everything in Silver",
      "Two complimentary Tech Week passes ($100 value)",
      "Recognition during the opening celebration",
      "Priority logo placement on the Tech Week website and signage",
      "Your logo on attendee badges",
      "A dedicated social post about your organization",
      "A sponsor feature in a Tech Week email",
    ],
  },
];

export default function SponsorsPage() {
  return (
    <main id="main" className="guide festival-guide">
      <div className={`guide-inner ${styles.page}`}>
        <header>
          <strong>Sponsor Baltimore Tech Week · {site.dates}</strong>
          <h1>Technology Creates Opportunity.</h1>
          <p className={styles.mission}>Put your brand behind the people building Baltimore’s future.</p>
          <p>Your sponsorship keeps workshops affordable for local talent, small business owners and emerging founders. Help a student explore a first job in tech, a shop owner reach new customers or a founder test an idea. We’ll handle the programming.</p>
        </header>
        <section aria-label="Sponsorship packages" className={styles.tiers}>
          {tiers.map(({ name, price, message, benefits }, index) => (
            <article key={name}>
              <div className={styles.band}>
                <HarborPrint day={index} />
                <h2>{name} Sponsor</h2>
                <strong>{price}</strong>
              </div>
              <h3>{message}</h3>
              <ul>
                {benefits.map(benefit => (
                  <li key={benefit}><Check aria-hidden="true" size={20} />{benefit}</li>
                ))}
              </ul>
              {name === "Silver" && <p className={styles.passNote}>Silver does not include complimentary Tech Week passes.</p>}
              <a href={sponsorUrl} className="guide-button" target="_blank" rel="noopener noreferrer">
                Apply for {name} <ArrowUpRight aria-hidden="true" />
              </a>
            </article>
          ))}
        </section>
        <footer>
          <p><strong>Own the conversation.</strong> Lead a panel or roundtable as a <Link href="/partners#panel-sponsor">$1,000 Presenting Host</Link>.</p>
          <p>Questions about sponsorship? <a href={`mailto:${site.email}`}>{site.email}</a></p>
        </footer>
      </div>
    </main>
  );
}
