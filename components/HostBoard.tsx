import Link from "next/link";
import { hostApplicationUrl, packages, presentingHost } from "@/lib/hosting";
import { HarborPrint } from "./HarborPrint";
import { PackageExamples } from "./PackageExamples";
import { HostBooking } from "./HostBooking";

export function HostBoard() {
  return (
    <div className="host-flow" id="packages">
      <h2>Choose your hosting package</h2>
      <ul className="host-offers">
        {[...packages, presentingHost].map((item, index) => (
          <li key={item.name} id={item.id}>
            <div className="offer-price">
              <HarborPrint day={index} />
              <strong>${item.price.toLocaleString("en-US")}</strong>
              <span>Up to {item.seats} attendees</span>
            </div>
            <div className="offer-description">
              <h3>{item.name}</h3>
              <ul className="offer-benefits">
                {item.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}
              </ul>
              <PackageExamples tier={item.name} />
            </div>
            <HostBooking href={hostApplicationUrl} className="partnership-cta" label={`Choose ${item.name}`} />
          </li>
        ))}
      </ul>
      <p>Apply by <time dateTime="2027-02-14">February 14, 2027</time>. You pay only after approval.</p>
      <p><em>Don’t want to host? <Link href="/sponsors" className="underline">See Silver and Gold sponsorships</Link>.</em></p>
    </div>
  );
}
