import { roomLimits } from "@/lib/session-times";
import { packages } from "@/lib/hosting";
import { HostBooking } from "./HostBooking";

export function HostBoard() {
  return (
    <div className="host-flow" id="packages">
      <h2>Choose a hosting package</h2>
      <p>{roomLimits} Room limits are subject to venue approval. Attendance is not guaranteed.</p>
      <ul className="tier-grid">
        {packages.slice().reverse().map((item) => (
          <li key={item.name}>
            <article className="tier-card">
              <span className="host-availability">Up to {item.seats} people</span>
              <h3 className="tier-name">{item.name}</h3>
              <p className="tier-price">${item.price.toLocaleString("en-US")}</p>
              <strong>{item.includes ? "Reach a wider audience" : "Teach a skill in a small group"}</strong>
              <ul className="tier-perks">
                <li>Tech talk{item.includes && " or panel. We can help find panelists when possible."}</li>
                <li>Workshop{!item.includes && " or roundtable"}</li>
                {item.includes && <li>All Community Host promotion benefits</li>}
                {item.benefits.map(text => <li key={text}>{text}</li>)}
              </ul>
              <HostBooking href={item.applicationUrl} className="partnership-cta" label={`Choose ${item.name}`} />
            </article>
          </li>
        ))}
      </ul>
      <p>Apply to host on April 27 or 28. We’ll confirm availability after review. Applying does not reserve a room.</p>
    </div>
  );
}
