import { hq } from "@/lib/site";
import { packages } from "@/lib/hosting";
import { HostBooking } from "./HostBooking";

export function HostBoard() {
  return (
    <div className="host-flow" id="packages">
      <h2>Hosting packages</h2>
      <p>Every package includes a private room at {hq.venue} on April 27 or 28. Each event receives a 60-minute time slot, including 45 minutes of programming and 15 minutes for attendee transitions and room setup.</p>
      <ul className="tier-grid">
        {packages.map((item, index) => (
          <li key={item.name}>
            <article className="tier-card" data-recommended={item.badge === "Recommended"}>
              {item.badge && <span className="host-badge">{item.badge}</span>}
              <h3 className="tier-name">{item.name}</h3>
              <p className="tier-price">${item.price.toLocaleString("en-US")}</p>
              <strong>Private room for up to {item.seats} guests</strong>
              <p className="tier-summary">{item.description}</p>
              <strong>{index ? `Everything in ${packages[index - 1].name}, plus` : "Includes"}</strong>
              <ul className="tier-perks">
                {item.benefits.map(text => <li key={text}>{text}</li>)}
              </ul>
              <HostBooking className="partnership-cta" label="Book a hosting call" />
            </article>
          </li>
        ))}
      </ul>
      <p>We’ll confirm your start time during booking. Additional events require separate bookings.</p>
    </div>
  );
}
