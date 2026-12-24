import { ArrowUpRight, HandHeart, MessagesSquare, UsersRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { HarborPrint } from "@/components/HarborPrint";
import { pageMeta, site } from "@/lib/site";
import "@fontsource/space-grotesk/latin-500.css";
import "@fontsource/space-grotesk/latin-600.css";
import styles from "./volunteer.module.css";

export const metadata = pageMeta(
  "/volunteer",
  "Volunteer",
  "Join the Baltimore Tech Week volunteer crew. Meet people in Baltimore’s tech community while helping first-time guests feel at home.",
);

function VolunteerLink() {
  return (
    <a
      className="guide-button"
      href="https://getwicon.com/bmoretechweekevents/get-involved?type=volunteer"
      target="_blank"
      rel="noopener noreferrer"
    >
      Sign up to volunteer <ArrowUpRight aria-hidden="true" />
    </a>
  );
}

export default function VolunteerPage() {
  return (
    <main id="main" className={`guide landing-page ${styles.page}`}>
      <header className={styles.hero}>
        <Image src="/images/volunteer-checkin.webp" alt="A volunteer handing a guest a badge at check-in" fill priority sizes="100vw" />
        <div className="guide-inner">
          <strong>{site.dates} · Baltimore, MD</strong>
          <h1>Volunteer at Baltimore Tech Week</h1>
          <p>Everyone’s welcome on the crew. You don’t need a background in tech to greet guests, help a workshop run smoothly or show someone around.</p>
          <div className={styles.actions}>
            <VolunteerLink />
            <Link href="/schedule">Tech Week guide</Link>
          </div>
        </div>
      </header>

      <section className={`guide-inner ${styles.benefits}`}>
        <h2>How you can help</h2>
        <div className={styles.tickets}>
          <article>
            <MessagesSquare aria-hidden="true" />
            <h3>Welcome guests</h3>
            <p>Hand out badges and ask guests what they’re excited to see. You might meet someone who shares your interests before the first session starts.</p>
          </article>
          <article>
            <HandHeart aria-hidden="true" />
            <h3>Lend a hand between sessions</h3>
            <p>Prefer working behind the scenes? Help a host set out materials and get the room ready for the next workshop.</p>
          </article>
          <article>
            <UsersRound aria-hidden="true" />
            <h3>Show people around</h3>
            <p>Walk a first-time visitor to their session or introduce them to another guest heading the same way. Now they know someone in the room.</p>
          </article>
        </div>
      </section>

      <section className="festival-pass">
        <HarborPrint day={1} />
        <div className="guide-inner">
          <h2>Baltimore could use your help</h2>
          <p>Questions about when or where you can help?</p>
          <div className={styles.actions}>
            <VolunteerLink />
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </div>
      </section>
    </main>
  );
}
