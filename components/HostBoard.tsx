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
      <p>Every host gets 30 minutes in a dedicated room, AV, microphones and Tech Week promotion.</p>
      <ul className="host-offers">
        {offers.map((item, index) => (
          <li key={item.name} id={item.price === 1000 ? "panel-sponsor" : undefined}>
            <div className="offer-price">
              <HarborPrint day={index} />
              <strong>${item.price.toLocaleString("en-US")}</strong>
              <span>Up to {item.seats} people</span>
            </div>
            <div className="offer-description">
              <h3>{item.name}{item.price === 500 && <small>Recommended</small>}</h3>
              <ul className="offer-benefits">
                <li>{item.price === 1000 ? "Own the conversation. Lead a branded panel or roundtable." : "Host a talk, workshop or product demo"}</li>
                {item.price === 500 && <li>All Community Host promotion benefits</li>}
                {item.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}
              </ul>
            </div>
            <HostBooking href={hostApplicationUrl} className="partnership-cta" label={`Choose ${item.name}`} />
          </li>
        ))}
      </ul>
      <p>Apply for April 27 or 28. You pay only after approval to secure your time.</p>
    </div>
  );
}
