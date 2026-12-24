export const hostApplicationUrl = "https://getwicon.com/bmoretechweekevents/get-involved?type=host";

export const packages = [
  {
    name: "Community Host", price: 250, seats: 20,
    focus: "Focused engagement",
    bestFor: ["Product education", "Hands-on workshops", "Relationship building", "Specialized audiences", "Program recruitment"],
    benefits: [
      "Your event on the Tech Week schedule",
      "A link you can share so people can sign up",
      "Your name and logo on our website",
      "Your event included in Tech Week announcements",
    ],
  },
  {
    name: "Signature Host", price: 500, seats: 75,
    focus: "Broader visibility",
    bestFor: ["Thought leadership", "Employer branding", "Product awareness", "Community engagement"],
    includes: "Everything in Community Host, plus",
    benefits: [
      "Your event marked “Featured” on the Tech Week schedule",
      "One social media post just for your event",
      "Priority choice of available event times",
      "Your event featured in a Tech Week email",
      "Your logo on Tech Week signage",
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
