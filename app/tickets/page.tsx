import Link from "next/link";
import { PassAction } from "@/components/PassAction";
import { closingVenue, kickoffVenue, pageMeta, site, studentPolicy, studentPrice, ticketPrice } from "@/lib/site";
import "@fontsource/space-grotesk/latin-600.css";

const pricing = `General Admission ${ticketPrice} · Student ${studentPrice}`;
export const metadata = pageMeta("/tickets", `Tickets · ${pricing}`, `Baltimore Tech Week, ${site.dates}. ${pricing}. One pass covers all three days.`);

const questions = [
  ["What can I attend for free?", "Join the Monday social and coworking at Tribe Social Cafe from 9 AM to 2 PM. No pass is required."],
  ["Does my pass reserve a seat in every session?", "No. Workshops and roundtables seat up to 75 people in the Featured Host room and up to 20 in the Community Host room. Check individual listings for registration requirements."],
  ["When will sessions be announced?", "Sessions are announced weekly starting in January, and the full schedule lands in February. Pass holders hear first."],
  ["Do I need a tech background?", "No. Sessions are built for beginners and the curious as much as for people already in the field."],
  ["Are community events included?", "Independent events are run by their own organizers. Some are free, some are paid, and each has its own registration."],
  ["Who qualifies for the student pass?", studentPolicy],
  ["Can I get a refund or transfer my ticket?", "Email team@bmoretechweek.com about refunds or transfers before you buy."],
  ["Bringing a class, cohort, or team?", <>Email <a href={`mailto:${site.email}`}>{site.email}</a> for group passes.</>],
] as const;

export default function TicketsPage() {
  return (
    <main id="main" className="guide festival-guide">
      <div className="guide-inner pass-page">
        <p>{site.dates} · 4MLK, Baltimore</p>
        <h1>One pass. Three days.</h1>
        <h2 className="pricing-line">{pricing}</h2>
        <p>Meet founders at NOLA ({kickoffVenue.time}), spend two days in talks and workshops at 4MLK, then celebrate at Unity ({closingVenue.time}).</p>
        <PassAction tickets id="ticket-list" />
        <p className="student-terms">Students must be 18+, enrolled at a university and use a .edu email. Bring student ID or pay the $25 difference.</p>
        <div className="guide-faq faq-content">
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <div className="faq-answer">{answer}</div>
            </details>
          ))}
        </div>
        <Link className="underline" href="/schedule">Explore the Festival Guide</Link>
      </div>
    </main>
  );
}
