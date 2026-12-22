import Image from "next/image";
import Link from "next/link";
import { pageMeta, site } from "@/lib/site";
import "@fontsource/space-grotesk/latin-600.css";

export const metadata = pageMeta("/about", "About", "Meet founder Khalif Cooper and learn why he started Baltimore Tech Week.");

export default function AboutPage() {
  return (
    <main id="main" className="guide festival-guide">
      <div className="guide-inner faq-content">
        <h1>About Baltimore Tech Week</h1>
        <p>{site.dates} · Baltimore, Maryland</p>
        <h2 className="pricing-line">Our mission</h2>
        <p>We want more people in Baltimore to have a way into tech. It’s easier to explore a career when you can ask someone how they got started. Baltimore Tech Week brings students, job seekers, founders, and local business owners together for three days of talks, workshops, and meetups.</p>
        <div className="organizer-note">
            <Image src="/images/khalif-cooper.jpeg" alt="Khalif Cooper" width={400} height={400} sizes="7rem" />
            <p>I’m Khalif Cooper, a software engineer in Baltimore. I started Baltimore Tech Week so more people in Baltimore could meet someone who can help them find a job, learn a skill, or start a business. This is year one. Come build it with us.</p>
          </div>
        <h2>What we hope changes in Baltimore</h2>
        <p>We want students to leave with a clearer path to their first tech job, founders to meet potential customers, and business owners to take home a tool they can use the next morning.</p>
        <h2 id="services" className="pricing-line">Work with local hosts</h2>
        <p>Do you offer event photography, video, design, moderation, catering, or a local business perk? <a href={`mailto:${site.email}?subject=Local%20services`}>Send us your portfolio and rates</a>. Hosts and providers agree on fees directly. Work is not guaranteed.</p>
        <Link href="/schedule" className="guide-button">Explore the Festival Guide</Link>
      </div>
    </main>
  );
}
