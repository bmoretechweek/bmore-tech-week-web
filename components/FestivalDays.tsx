import { HarborPrint } from "@/components/HarborPrint";
import { hq, pillars } from "@/lib/site";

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
            {id !== "monday" && (
              <a className="day-venue" href={hq.mapsUrl} aria-label={`View ${hq.venue} on Google Maps for ${day}`}>
                {hq.venue} · Get directions
              </a>
            )}
            <p>{summary}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
