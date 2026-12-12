import { TallySpeakerForm } from "@/components/TallySpeakerForm";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Speak at Bmore Tech Week",
  "Share useful ideas with Baltimore’s tech community. Apply to lead a practical workshop or talk at Bmore Tech Week in April 2027.",
);

export default function SpeakPage() {
  return (
    <main className="plain-page">
      <div className="page-top">
        <div className="week-wrap speak-flow">
          <header id="main">
            <p className="speak-deadline">
              Speaker applications are reviewed on a rolling basis through February 1, 2027. Apply early; selected speakers will hear from us as the program takes shape.
            </p>
            <h1>Bring the lesson you wish you’d heard.</h1>
            <p className="plain-lede">
              Share what you’ve learned about getting into tech, building with AI responsibly, finding customers, growing a company, or winning government work. Give attendees a practical next step, not just a trend.
            </p>
          </header>
          <p className="speak-fee-note">
            Speaking is voluntary; speaker fees are not available for 2027.
          </p>
          <TallySpeakerForm />
        </div>
      </div>
    </main>
  );
}
