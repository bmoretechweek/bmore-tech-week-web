"use client";

import { site, sponsorPackages } from "@/lib/site";

export function SponsorInquiry() {
  return (
    <form className="festival-inquiry" onSubmit={event => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const body = Array.from(data, ([key,value]) => `${key}: ${value}`).join("\n");
      window.location.href = `mailto:${site.email}?subject=Sponsorship%20inquiry&body=${encodeURIComponent(body)}`;
    }}>
      <label>Sponsorship tier
        <select name="Tier" required defaultValue="">
          <option value="" disabled>Choose a package</option>
          {sponsorPackages.map(tier => <option key={tier.id}>{tier.name} · {tier.price}</option>)}
        </select>
      </label>
      <label>Full name<input name="Name" required autoComplete="name" /></label>
      <label>Organization<input required name="Organization" maxLength={100} /></label>
      <label>Contact email<input required name="Email" type="email" autoComplete="email" maxLength={160} /></label>
      <label>Who would you like to reach? (Optional)<textarea name="Goals" maxLength={500} /></label>
      <button className="guide-button">Prepare sponsorship email</button>
      <p>Review and send the draft in your email app, or email <a href={`mailto:${site.email}`}>{site.email}</a> directly.</p>
    </form>
  );
}
