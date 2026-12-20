import { ArrowUpRight } from "lucide-react";
import { HarborPrint } from "@/components/HarborPrint";
import { closingVenue, hq, pillars } from "@/lib/site";

export function FestivalDays() {
  return (
    <div className="day-prints">
      {pillars.map(({ id, day, tagline, summary }, index) => (
        <article key={id}>
          <time dateTime={`2027-04-${26 + index}`}>
            <span>{day}</span>
            <span>Apr</span>
            <strong>{26 + index}</strong>
            <HarborPrint day={index} />
          </time>
          <div>
            {tagline && <h3>{tagline}</h3>}
            <p>{summary}</p>
            {id === "monday" ? (
              <div className="day-locations">
                <p className="day-venue">Location to be announced</p>
              </div>
            ) : (
              <div className="day-locations">
                <VenueLink label="Main program" name={hq.venue} href={hq.mapsUrl} />
                {id === "wednesday" && (
                  <VenueLink label="Closing celebration" name={closingVenue.name} href={closingVenue.mapsUrl} />
                )}
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

function VenueLink({ label, name, href }: { label: string; name: string; href: string }) {
  return (
    <a className="day-venue" href={href} aria-label={`${label} at ${name} — get directions`}>
      <span><small>{label}</small>{name}</span>
      <ArrowUpRight aria-hidden="true" />
    </a>
  );
}
