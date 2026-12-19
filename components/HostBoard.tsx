import { hostPackages } from "@/lib/involve";

export function HostBoard() {
  return (
    <ul className="tier-grid">
      {hostPackages.map((item) => (
        <li key={item.name}>
          <article className="tier-card">
            <p className="tier-name">{item.name}</p>
            <p className="tier-price">{item.price}</p>
            <p className="tier-summary">{item.summary}</p>
            <ul className="tier-perks">
              <li>{item.room}</li>
            </ul>
          </article>
        </li>
      ))}
    </ul>
  );
}
