export const packages = [
  {
    name: "Community Host", price: 250, seats: 20,
    badge: null,
    description: "For workshops, demos, and small discussions.",
    benefits: [
      "Creative control over your event",
      "Official festival calendar listing",
      "Your logo on the event page",
      "Official brand kit and host badge",
      "Manage your own registration",
    ],
  },
  {
    name: "Event Host", price: 500, seats: 75,
    badge: "Recommended",
    description: "For panels, talks, and networking events.",
    benefits: [
      "Your logo on shared signage",
      "One dedicated social media spotlight",
    ],
  },
  {
    name: "Featured Event Partner", price: 1000, seats: 75,
    badge: "Limited availability",
    description: "Promote your brand throughout Tech Week.",
    benefits: [
      "Your logo on festival banners",
      "Featured placement on our website",
      "Two social media spotlights in total",
      "Your event featured in an attendee email",
      "Official Featured Event Partner designation",
    ],
  },
];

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
