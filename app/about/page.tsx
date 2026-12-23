import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { pageMeta, site, ticketPricing } from "@/lib/site";
import "@fontsource/space-grotesk/latin-600.css";

export const metadata = pageMeta("/about", "About", "Baltimore Tech Week brings students, founders, career changers and local employers together for three days of small-group learning and conversation across the city.");

export default function AboutPage() {
  return (
    <main id="main" className="guide festival-guide">
      <div className="guide-inner faq-content">
        <h1>About Baltimore Tech Week</h1>
        <p>{site.dates} · Baltimore, Maryland</p>
        <p>Baltimore Tech Week is a three-day festival where you can explore a career in tech, try an idea for your business and meet the people building technology across Baltimore.</p>

        <h2 className="pricing-line">Why we started Tech Week</h2>
        <p>It’s hard to picture yourself in a new field when you don’t know anyone who works in it. We started Baltimore Tech Week to make that first introduction easier, whether you’re a student, changing careers or starting a company.</p>

        <h2 className="pricing-line">Small rooms, more time to talk</h2>
        <p>At 4MLK, you’ll join a group of up to 20 or 75 people, depending on the room. Sessions last 30 minutes, with breaks built in so you can ask a follow-up question or keep talking over coffee.</p>
        <p>Bring a decision you’re weighing. Which cybersecurity skills should you practice first? Is your app ready for customers? Talk it through with people who’ve faced the same choice.</p>

        <h2 className="pricing-line">Come on your own</h2>
        <p>Join us Monday morning at Tribe Social Cafe for free coworking from 9 AM to noon. Or start with the evening kickoff at NOLA, included in your pass. You’ll have two more days to get to know the people you meet.</p>
        <p className="pricing-line"><strong>{ticketPricing}</strong></p>
        <div className="intro-links">
          <Link href="/tickets" className="guide-button host-invite">View festival passes <ArrowRight aria-hidden="true" /></Link>
          <Link href="/partners">Host an Event</Link>
        </div>
      </div>
    </main>
  );
}
