export const hostApplicationUrl = "https://getwicon.com/bmoretechweekevents/get-involved?type=host";

export const packages = [
  {
    name: "Community Host" as const, price: 250, seats: 20,
    id: "community-host",
    benefits: [
      "A room for up to 20 people",
      "Your event on the Tech Week schedule",
      "Your name and logo on our website",
      "Your event in Tech Week announcements",
    ],
  },
  {
    name: "Signature Host" as const, price: 500, seats: 75,
    id: "signature-host",
    benefits: [
      "Everything in Community Host",
      "A room for up to 75 people",
      "A “Featured” spot on the schedule",
      "Priority choice of event times",
      "A social post about your event",
      "Your event featured in a Tech Week email",
      "Your logo and a link on our website",
      "Your logo on event signs",
      "Your logo in our group sponsor thank-you post",
    ],
  },
];

export const presentingHost = {
  name: "Presenting Host" as const, price: 1000, seats: 75,
  id: "panel-sponsor",
  benefits: [
    "Everything in Signature Host",
    "“Presented by” credit on your session",
    "Up to three panelists and a moderator, or a roundtable facilitator",
    "Free entry for your speakers that day",
    "Priority logo placement on our website and signs",
    "Your logo on attendee badges",
    "Recognition at the opening celebration",
    "Two Tech Week passes ($100 value)",
  ],
};

export const fields = {
  organization: "Organization name",
  name: "Contact name",
  email: "Contact email",
  title: "Proposed session title",
  description: "Session description and format",
  registration: "Will you manage registration independently?",
};

export function parseProposal(data: unknown, tier: number) {
  if (!Number.isInteger(tier) || !packages[tier] || !data || typeof data !== "object") return null;
  const result: Record<string, string> = {};
  for (const key of Object.keys(fields)) {
    const value = (data as Record<string, unknown>)[key];
    if (typeof value !== "string" || !value.trim() || value.length > (key === "description" ? 1200 : 160)) return null;
    result[key] = value.trim();
  }
  if (!["Yes", "No"].includes(result.registration)) return null;
  return /^[^@\s,;<>]+@[^@\s,;<>]+\.[^@\s,;<>]+$/.test(result.email) ? result : null;
}
