import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { HarborPrint } from "@/components/HarborPrint";
import { PackageExamples } from "@/components/PackageExamples";
import { hostAndSponsorDeadline, pageMeta, site } from "@/lib/site";
import styles from "./sponsors.module.css";

const sponsorUrl = "https://getwicon.com/bmoretechweekevents/get-involved?type=sponsor";

export const metadata = pageMeta(
  "/sponsors",
  "Sponsor Baltimore Tech Week",
  `Sponsor Baltimore Tech Week without hosting a session. Silver is $500 and Gold is $1,000. Apply by ${hostAndSponsorDeadline.label}.`,
);

const tiers = [
  {
    name: "Silver",
    price: "$500",
    message: "Show your support for local talent.",
    benefits: [
      "Your logo and a link on our website",
      "Your logo on event signs",
      "Your logo in our group sponsor thank-you post",
    ],
  },
  {
    name: "Gold",
    price: "$1,000",
    message: "Be seen throughout Tech Week.",
    benefits: [
      "Everything in Silver",
      "Priority logo placement on our website and signs",
      "Your logo on attendee badges",
      "A social post about your company",
      "Your company featured in a Tech Week email",
      "Recognition at the opening celebration",
      "Two Tech Week passes ($100 value)",
    ],
  },
] as const;

export default function SponsorsPage() {
  return (
    <main id="main" className="plain-page partnership-page">
      <div className={`page-top ${styles.page}`}>
        <div className="week-wrap">
          <header className="partnership-hero sponsor-intro">
            <p className="week-kicker">Sponsor Baltimore Tech Week · {site.dates}</p>
            <h1>Be seen at Baltimore Tech Week, no session required</h1>
          </header>
          <section aria-label="Sponsorship packages" className={styles.tiers}>
            {tiers.map(({ name, price, message, benefits }, index) => (
              <article key={name}>
                <div className={styles.band}>
                  <HarborPrint day={index} />
                  <h2 className="sponsor-name">{name} Sponsor</h2>
                  <strong className="sponsor-price">{price}</strong>
                </div>
                <p className={styles.message}><em>{message}</em></p>
                <ul>
                  {benefits.map(benefit => (
                    <li key={benefit}><Check aria-hidden="true" size={20} />{benefit}</li>
                  ))}
                </ul>
                <div className={styles.examples}>
                  <PackageExamples tier={name} />
                </div>
                {name === "Silver" ? (
                  <p className={styles.passNote}>Silver does not include Tech Week passes.</p>
                ) : (
                  <p className={styles.passNote}>Limited to six companies, shared with Presenting Hosts.</p>
                )}
                <a href={sponsorUrl} className="guide-button" target="_blank" rel="noopener noreferrer">
                  Apply for {name} <ArrowUpRight aria-hidden="true" />
                </a>
              </article>
            ))}
          </section>
          <footer>
            <p><strong>Apply by <time dateTime={hostAndSponsorDeadline.date}>{hostAndSponsorDeadline.label}</time>.</strong></p>
            <p><em>Want to lead a session too? See <Link href="/partners#signature-host">Signature</Link> and <Link href="/partners#panel-sponsor">Presenting Host</Link>.</em></p>
            <p>Questions? Email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
          </footer>
        </div>
      </div>
    </main>
  );
}
