import { packages } from "@/lib/hosting";
import { HostBooking } from "./HostBooking";

export function HostBoard() {
  return (
    <div className="host-flow" id="packages">
      <h2>Choose a room for your event</h2>
      <ul className="tier-grid">
        {packages.map((item) => (
          <li key={item.name}>
            <article className="tier-card">
              <span className="host-availability">{item.slotsLeft} {item.slotsLeft === 1 ? "slot" : "slots"} left</span>
              <h3 className="tier-name">{item.name}</h3>
              <p className="tier-price">${item.price.toLocaleString("en-US")}</p>
              <strong>{item.includes ?? `Private room for up to ${item.seats} people`}</strong>
              <ul className="tier-perks">
                {item.includes && <li>A larger private room for up to {item.seats} people</li>}
                {item.benefits.map(text => <li key={text}>{text}</li>)}
              </ul>
              <HostBooking className="partnership-cta" label="Book a call" />
            </article>
          </li>
        ))}
      </ul>
      <p>On the call, we’ll help you pick a time. You get 45 minutes to lead your event. We set aside 15 minutes between events for room setup.</p>
    </div>
  );
}
