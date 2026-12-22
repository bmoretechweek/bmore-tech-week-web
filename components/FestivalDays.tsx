import { ArrowUpRight } from "lucide-react";
import { HarborPrint } from "@/components/HarborPrint";
import { closingVenue, hq, pillars, morningVenue, kickoffVenue } from "@/lib/site";

export function FestivalDays({ preview = false }: { preview?: boolean }) {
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
            {preview ? (
              <p>{id === "monday"
                ? `Join free coworking at Tribe, 9 AM–2 PM. Meet the community at the kickoff at NOLA Seafood & Spirits · ${kickoffVenue.time}.`
                : id === "tuesday"
                  ? "Build practical skills and explore tech careers at 4MLK. Meet up across the city after 5 PM."
                  : `Explore entrepreneurship with local founders at 4MLK. Join the closing celebration at Unity · ${closingVenue.time}.`}</p>
            ) : <>
              <p>{summary}</p>
              {id === "monday" ? (
                <div className="day-locations">
                  <VenueLink label="Free · 9 AM–2 PM" name={morningVenue.name} href={morningVenue.mapsUrl} />
                  <VenueLink label={`Official kickoff · ${kickoffVenue.time}`} name={kickoffVenue.name} href={kickoffVenue.mapsUrl} />
                </div>
              ) : (
                <div className="day-locations">
                  <VenueLink label="Main program · 9 AM–5 PM" name={hq.venue} href={hq.mapsUrl} />
                  {id === "wednesday" && (
                    <VenueLink label={`Closing celebration · ${closingVenue.time}`} name={closingVenue.name} href={closingVenue.mapsUrl} />
                  )}
                </div>
              )}
            </>}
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
