import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { HostBooking } from "@/components/HostBooking";
import { HostBoard } from "@/components/HostBoard";
import { hq, pageMeta } from "@/lib/site";

export const metadata = pageMeta("/partners", "Host an Event", "Help Baltimore residents discover career paths, learn practical skills, and connect with local resources. Host a session starting at $250.");

export default function PartnersPage() {
  return (
    <main className="plain-page partnership-page">
      <div className="page-top">
        <div className="week-wrap partnership-wrap">
          <header className="partnership-hero" id="main">
            <p className="week-kicker">Baltimore Tech Week · April 27–28, 2027 · {hq.venue}, Baltimore</p>
            <h1>Host an Event</h1>
            <p className="plain-lede">You lead a 45-minute talk, workshop, or discussion. We provide the room and help spread the word.</p>
            <div className="venue-prompt">
              <strong>Already have a place to hold your event?</strong>
              <Link href="/community-events">
                Host a community event for $150
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </header>
          <section className="partnership-section">
            <HostBoard />
          </section>
          <section className="partnership-section food-partners" id="food" aria-labelledby="food-heading">
            <div className="food-photo">
              <Image src="/images/coffee-croissants.jpg" alt="Coffee and fresh pastries on a wooden tray" fill sizes="(max-width: 760px) 92vw, (max-width: 1280px) 42vw, 520px" />
            </div>
            <div>
              <p className="week-kicker">Food &amp; Beverage Partners</p>
              <h2 id="food-heading">Help fuel Baltimore Tech Week</h2>
              <p className="food-intro">Bring a taste of your restaurant, café, or bakery to the festival. We’re also looking for local brands to share drinks between sessions.</p>
              <ul className="food-options">
                <li><strong>Breakfast</strong> Coffee, tea, and pastries</li>
                <li><strong>Lunch</strong> Boxed meals or catering</li>
                <li><strong>Breaks</strong> Snacks, water, juice, or samples</li>
              </ul>
              <p className="food-note">Let’s talk about what you can bring, how many people you can serve, and when.</p>
              <HostBooking className="partnership-cta" label="Book a food &amp; beverage call" />
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
