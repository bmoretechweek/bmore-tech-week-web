import { hostApplicationUrl, packages } from "@/lib/hosting";
import { HarborPrint } from "./HarborPrint";
import { HostBooking } from "./HostBooking";

export function HostBoard() {
  const offers = [
    ...packages,
    {
      name: "Presenting Host", price: 1000, seats: 75,
      benefits: [
        "All Signature Host promotion benefits",
        "“Presented by” credit on your panel or roundtable",
        "Official Tech Week sponsor recognition and logo placement",
        "Your logo on attendee badges",
        "Two complimentary Tech Week passes ($100 value)",
        "Bring a roundtable facilitator or up to three panelists and a moderator",
      ],
    },
  ];

  return (
    <div className="host-flow" id="packages">
      <h2>Choose your hosting package</h2>
      <p>You control the programming for your 30-minute session. Every package includes a dedicated room, AV, microphones, an official festival listing and shared promotion.</p>
      <p>Room capacities are maximums. Attendance is not guaranteed.</p>
      <ul className="host-offers">
        {offers.map((item, index) => (
          <li key={item.name} id={item.price === 1000 ? "panel-sponsor" : undefined}>
            <div className="offer-price">
              <HarborPrint day={index} />
              <strong>${item.price.toLocaleString("en-US")}</strong>
              <span>Up to {item.seats} attendees</span>
            </div>
            <div className="offer-description">
              <h3>{item.name}</h3>
              {"bestFor" in item ? (
                <>
                  <p><strong>{item.focus}</strong> · Best for</p>
                  <ul className="offer-benefits">
                    {item.bestFor.map(goal => <li key={goal}>{goal}</li>)}
                  </ul>
                </>
              ) : <p>Bring potential business partners together for a branded panel or roundtable.</p>}
              <details className="mt-4">
                <summary className="cursor-pointer font-bold">Package benefits</summary>
                <ul className="offer-benefits">
                  {"includes" in item && item.includes && <li>{item.includes}</li>}
                  {item.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}
                </ul>
              </details>
            </div>
            <HostBooking href={hostApplicationUrl} className="partnership-cta" label={`Choose ${item.name}`} />
          </li>
        ))}
      </ul>
      <p>Apply for April 27 or 28. You pay only after approval to secure your time.</p>
    </div>
  );
}
