import { sessionFormats, workshopMinutes } from "@/lib/site";
import { packages } from "@/lib/hosting";
import { HostBooking } from "./HostBooking";

export function HostBoard() {
  return (
    <div className="host-flow" id="packages">
      <h2>Choose a hosting package</h2>
      <p>Featured Host offers up to 75 seats for every format, plus dedicated promotion. Community Host is designed for groups of up to 20. Room limits are subject to venue approval. Attendance is not guaranteed.</p>
      <ul className="tier-grid">
        {packages.slice().reverse().map((item) => (
          <li key={item.name}>
            <article className="tier-card">
              <span className="host-availability">Up to {item.seats} people</span>
              <h3 className="tier-name">{item.name}</h3>
              <p className="tier-price">${item.price.toLocaleString("en-US")}</p>
              <strong>{item.includes ? "Reach a wider audience in any format" : "Teach a skill in a small group"}</strong>
              <ul className="tier-perks">
                <li>{item.includes ? "30-minute talk or panel for up to 75 people. We can help find panelists when possible." : "30-minute talk for up to 20 people"}</li>
                <li>{workshopMinutes}-minute workshop or roundtable for up to {item.seats} people</li>
                {item.includes && <li>All Community Host promotion benefits</li>}
                {item.benefits.map(text => <li key={text}>{text}</li>)}
              </ul>
              <HostBooking href={item.applicationUrl} className="partnership-cta" label={`Choose ${item.name}`} />
            </article>
          </li>
        ))}
      </ul>
      <p>{sessionFormats} Request a time for April 27 or 28 in your application. We’ll confirm availability after review. Applying does not reserve a room.</p>
    </div>
  );
}
