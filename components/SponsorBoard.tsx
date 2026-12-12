import { sponsorTierCopy } from "@/lib/involve";

export function SponsorBoard() {
  return (
    <ul className="tier-grid">
      {sponsorTierCopy.map((item) => (
        <li key={item.id}>
          <article className="tier-card">
            <p className="tier-name">{item.name}</p>
            <p className="tier-price">{item.price}</p>
            <p className="tier-summary">{item.summary}</p>
            <ul className="tier-perks">
              {item.perks.map((perk) => (
                <li key={perk}>{perk}</li>
              ))}
            </ul>
          </article>
        </li>
      ))}
    </ul>
  );
}
