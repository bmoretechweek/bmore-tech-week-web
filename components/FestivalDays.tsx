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
                ? <>
                    Bring your laptop to {morningVenue.name} for a free morning social with coworking, coffee and conversation · 9 AM–noon.
                    <br /><br />
                    Join the kickoff at {kickoffVenue.name} · {kickoffVenue.time}.
                  </>
                : id === "tuesday"
                  ? <>
                      Explore careers in AI and cybersecurity through hands-on workshops and talks at {hq.venue} · 9 AM–5 PM.
                      <br /><br />
                      Over lunch, ask local professionals which skills helped them land their first tech job.
                    </>
                  : <>
                      Meet Baltimore founders at {hq.venue} and learn how they turned ideas into apps and found their first customers · 9 AM–5 PM.
                      <br /><br />
                      Celebrate the week at Unity · {closingVenue.time}.
                    </>}</p>
            ) : <>
              <p>{summary}</p>
              {id === "monday" ? (
                <div className="day-locations">
                  <VenueLink label="Free · 9 AM–noon" name={morningVenue.name} href={morningVenue.mapsUrl} />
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
