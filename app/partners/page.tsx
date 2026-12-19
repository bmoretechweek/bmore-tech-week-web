import { HostBooking } from "@/components/HostBooking";
import { HostBoard } from "@/components/HostBoard";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/partners", "Host an Event", "Help Baltimore residents discover career paths, learn practical skills, and connect with local resources. Host a session starting at $250.");

const food = ["Coffee and breakfast", "Lunch and catering", "Snacks and refreshments", "Water and beverages", "Product sampling and on-site experiences"];

export default function PartnersPage() {
  return (
    <main className="plain-page partnership-page">
      <div className="page-top">
        <div className="week-wrap partnership-wrap">
          <header className="partnership-hero" id="main">
            <p className="week-kicker">Technology Creates Opportunity</p>
            <h1>Host an Event</h1>
            <p className="plain-lede">Lead a workshop, talk, or live demo at Baltimore Tech Week, April 26–28, 2027. Start with a skill you can teach or a decision your team learned from.</p>
          </header>
          <section className="partnership-section">
            <div className="partnership-section-heading"><h2>What makes a strong session?</h2></div>
            <p className="plain-lede">Tell us who it’s for, what they’ll practice, and what they’ll be able to do afterward.</p>
            <p className="partnership-proof">For example, help first-time developers prepare for a portfolio review. Walk through a sample project, explain what a hiring manager looks for, then let attendees rewrite their own project descriptions and ask for feedback.</p>
          </section>
          <section className="partnership-section">
            <div className="partnership-section-heading"><h2>Choose your space</h2></div>
            <p className="plain-lede">You bring the speakers, program, and team. Every hosting package includes an approved venue slot, an official calendar listing, and shared promotion.</p>
            <HostBoard />
            <p className="partnership-proof" id="apply">Bring your session idea to the call. We’ll discuss the audience, room setup, and available times.</p>
            <HostBooking className="week-btn partnership-cta" />
          </section>
          <section className="partnership-section" id="food">
            <p className="week-kicker">Food &amp; Beverage Partners</p>
            <div className="partnership-section-heading"><h2>Help Fuel Baltimore Tech Week</h2></div>
            <p className="plain-lede">Local restaurants, cafés, and beverage brands can provide meals, drinks, or snacks. Book a call to discuss quantities and timing.</p>
            <ul className="tier-perks">{food.map(item => <li key={item}>{item}</li>)}</ul>
            <HostBooking className="week-btn partnership-cta" label="Become a Food &amp; Beverage Partner" />
          </section>
        </div>
      </div>
    </main>
  );
}
