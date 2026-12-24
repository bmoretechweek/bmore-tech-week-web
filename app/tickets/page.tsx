import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { HarborPrint } from "@/components/HarborPrint";
import { PassAction } from "@/components/PassAction";
import { closingVenue, kickoffVenue, pageMeta, site, studentPolicy, studentPrice, ticketPrice } from "@/lib/site";
import "@fontsource/space-grotesk/latin-600.css";
import styles from "./tickets.module.css";

const pricing = `General Admission ${ticketPrice} · Student ${studentPrice}`;
export const metadata = pageMeta("/tickets", `Tickets · ${pricing}`, `Baltimore Tech Week, ${site.dates}. ${pricing}. Both passes include hands-on workshops, networking and the opening and closing celebrations.`);

const benefits = [
  ["Monday night at NOLA", `Coming solo? Start at ${kickoffVenue.name} from ${kickoffVenue.time}. Ask someone which workshop they’re heading to tomorrow.`],
  ["Hands-on workshops at 4MLK", "Try AI tools for your next marketing campaign and learn practical ways to keep your accounts secure."],
  ["From idea to first customer", "Ask local founders what went into the first version of their app, what they left out and how they found customers."],
  ["Career conversations over lunch", "Deciding between a certification and a portfolio project? Ask people working in tech what helped them get hired."],
  ["Find a collaborator", "Use a speed networking roundtable to pitch an idea. Ask who’s solved a similar problem and trade contact info."],
  ["Wednesday night at Unity", `Dress up for the closing celebration at ${closingVenue.name} from ${closingVenue.time}. Pick up a conversation you started at 4MLK.`],
];

export default function TicketsPage() {
  return (
    <main id="main" className="guide festival-guide">
      <div className={`guide-inner ${styles.page}`}>
        <p>{site.dates} · Baltimore, MD</p>
        <h1>Who will you meet in three days?</h1>
        <p>Bring a question about your career, your business or an idea you’ve been sketching out. Spend three days with Baltimore founders, students and people doing the work you want to try.</p>
        <section className={styles.options} aria-label="Festival pass prices">
          {[[ticketPrice, "General admission"], [studentPrice, "Student"]].map(([price, name], index) => (
            <article key={name}>
              <HarborPrint day={index} />
              <h2>{name}</h2>
              <strong>{price}</strong>
              <span>{index === 0 ? "All three days · Both parties included" : "Same access · Student ID required"}</span>
            </article>
          ))}
        </section>
        <p className={styles.terms}><strong>Student rate</strong> · {studentPolicy}</p>
        <PassAction tickets id="ticket-list" />
        <h2 className={styles.heading}>One pass takes you from NOLA to Unity</h2>
        <ul className={styles.benefits}>
          {benefits.map(([name, description]) => (
            <li key={name}>
              <Check aria-hidden="true" size={21} />
              <div><strong>{name}</strong><p>{description}</p></div>
            </li>
          ))}
        </ul>
        <p className={styles.terms}>Room capacity varies. Some sessions may require a separate RSVP.</p>
        {process.env.NEXT_PUBLIC_TICKETS_SOLD_OUT !== "true" && <PassAction hero id="ticket-close" />}
        <div className={styles.links}>
          <Link href="/schedule">Explore the Festival Guide <ArrowRight aria-hidden="true" /></Link>
          <a href={`mailto:${site.email}?subject=Festival%20passes`}>Ask about groups, refunds or transfers</a>
        </div>
      </div>
    </main>
  );
}
