import { Program } from "@/components/Program";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FestivalDays } from "@/components/FestivalDays";
import { venuePhotos, perks, opportunities, partnerEvents, announcements, morningVenue, kickoffVenue, closingVenue, hq, pageMeta, eventCategories, site } from "@/lib/site";
import "@fontsource/space-grotesk/latin-600.css";

export const metadata = pageMeta("/schedule", "Festival Guide", "Join the April 26 kickoff, explore community-hosted events on April 27–28, and celebrate the close of Baltimore Tech Week.");

export default function FestivalGuide() {
  return (
    <main id="main" className="guide festival-guide">
      <div className="guide-inner">
        <h1>Festival Guide</h1>
        <p>{site.dates} · {site.where} · All times Eastern</p>
        <p>{announcements}</p>
        <nav className="guide-actions" aria-label="Festival guide sections">
          <a href="#schedule">Daily schedule</a>
          <a href="#venue">Venues &amp; directions</a>
          <a href="#community">Community events</a>
          <a href="#visit">Plan your visit</a>
          {opportunities.length > 0 && <a href="#opportunities">Opportunities</a>}
          {perks.length >= 3 && <a href="#perks">Local perks</a>}
        </nav>
        <section id="schedule">
          <h2>Three days in Baltimore</h2>
          <FestivalDays />
          <Program />
        </section>
        <section id="venue" aria-labelledby="venue-title">
          <h2 id="venue-title">Four stops across Baltimore</h2>
          <a className="festival-map" href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(morningVenue.street + ", Baltimore MD")}&waypoints=${encodeURIComponent(kickoffVenue.street + ", Baltimore MD|" + hq.street + ", Baltimore MD")}&destination=${encodeURIComponent(closingVenue.street + ", Baltimore MD")}`}>See all four stops in Google Maps <ArrowUpRight aria-hidden="true" /></a>
          <figure>
            <div className="venue-photos">
              <Image src="/images/4mlk-exterior.webp" width={1400} height={940} alt="The curved glass façade of 4MLK in downtown Baltimore" />
              <Image src="/images/4mlk-meeting.webp" width={760} height={500} alt="A glass-walled meeting room at 4MLK" />
              <Image src="/images/4mlk-lounge.webp" width={760} height={500} alt="People gathering by the windows in the Civic Lounge" />
            </div>
            <figcaption>4MLK, its meeting spaces and the Civic Lounge. Photos from <a href="https://www.4mlk.com/">4MLK</a>.</figcaption>
          </figure>
          <div className="venue-info">
            <div>
              <h3>Baltimore Tech Week headquarters at {hq.venue}</h3>
              <p>Try a tool in a workshop, then catch up with the person who taught it in the Civic Lounge.</p>
              <Link href="/tickets">See festival tickets</Link>
            </div>
            <div>
              <strong>April 27–28 · 9 AM–5 PM</strong>
              <address>{hq.venue} · {hq.street}<br />{hq.cityLine}</address>
              <a className="guide-button" href={hq.mapsUrl}>Get directions <ArrowUpRight /></a>
            </div>
          </div>
          <div className="venue-list">
            {[
              { ...morningVenue, when: "Monday · 9 AM–2 PM", event: "Coffee and free coworking", area: "Downtown" },
              { ...kickoffVenue, when: `Monday · ${kickoffVenue.time}`, event: "Official kickoff", area: "Federal Hill" },
              { ...closingVenue, when: `Wednesday · ${closingVenue.time}`, event: "Closing celebration · Cocktail attire", area: "Mount Vernon" },
            ].map(place => (
              <a key={place.name} href={place.mapsUrl}>
                {venuePhotos[place.name] && <figure className="stop-photo">
                  <Image src={venuePhotos[place.name].src} alt={venuePhotos[place.name].alt} width={900} height={450} />
                  <figcaption>{venuePhotos[place.name].credit}</figcaption>
                </figure>}
                <span>{place.when}<br />{place.event}</span>
                <span><strong>{place.name}</strong><br />{place.street} · {place.area}</span>
                <ArrowUpRight aria-label="Directions" />
              </a>
            ))}
          </div>
        </section>
        <section id="community">
          <h2>Tuesday evening community events</h2>
          <p>Local organizers host their own events around Baltimore starting at 5 PM or later. Each has its own registration and may charge admission.</p>
          {partnerEvents.map(event => (
            <article key={event.id}>
              <h3>{event.name}</h3>
              <p>{event.host} · {event.venue} · {event.time} · {event.ticket}</p>
              <p>{event.description}</p>
              {event.rsvpUrl && <a className="underline" href={event.rsvpUrl}>Register for {event.name}</a>}
            </article>
          ))}
          <Link className="underline" href="/community-events">Host an event at your venue</Link>
        </section>
        {opportunities.length > 0 && <section id="opportunities" className="visit-notes">
          <h2>Opportunities</h2>
          {opportunities.map(item => <p key={item.url}><a href={item.url}>{item.name}</a> · {item.organization}</p>)}
        </section>}
        {perks.length >= 3 && <section id="perks" className="visit-notes">
          <h2>Local perks</h2>
          {perks.map(item => <details key={item.business}><summary>{item.business} · {item.offer}</summary><p>{item.terms}</p></details>)}
        </section>}
        <section id="visit" className="visit-notes">
          <h2>Plan your visit</h2>
          <details><summary>Directions, parking and transit</summary><p>Choose a venue above to open its map. Select transit or driving directions from your starting point. Check parking signs and garage hours for evening events.</p></details>
          <details><summary>What should I bring?</summary><p>Bring your student ID if you purchased a student pass. A laptop is welcome at Monday’s coworking session. Check workshop listings for specific supplies. Wednesday’s closing celebration calls for cocktail attire.</p></details>
          <details><summary>Do I need to reserve a spot?</summary><p>Drop in at Tribe Social Cafe without a ticket. Workshops and roundtables seat up to 75 people or 20, depending on the room. Check session listings for RSVP instructions before you arrive.</p></details>
          <details><summary>Food and drinks</summary><p>Food and drinks are available for purchase at Tribe Social Cafe. Monday’s drop-in has no scheduled lunch.</p></details>
          <details><summary>Accessibility and accommodations</summary><p>Email <a href={`mailto:${site.email}?subject=Accessibility`}>{site.email}</a> with the venue or session you plan to attend and what you need.</p></details>
        </section>
        <section className="guide-index">
          <h2>Event topics</h2>
          <ul>{eventCategories.map(topic => <li key={topic}>{topic}</li>)}</ul>
        </section>
      </div>
    </main>
  );
}
