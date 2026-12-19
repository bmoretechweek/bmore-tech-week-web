const networking = ["Networking mixer", "Industry meetup", "Structured networking"];
const sessions = ["Panel", "Fireside chat", "Presentation", "Demonstration", ...networking];

export const packages = [
  { name: "Workshop Host", room: "Workshop room", seats: 20, hours: 1, price: 250, formats: ["Workshop", "Small-group discussion"] },
  { name: "Session or Networking Host", room: "Main room", seats: 75, hours: 1, price: 500, formats: sessions },
  { name: "Featured Event Host", room: "Main room", seats: 75, hours: 2, price: 1000, formats: [...sessions, "Workshop", "Multi-part program"] },
];

export const fields = {
  format: "Event format",
  organization: "Organization",
  name: "Contact name",
  email: "Contact email",
  title: "Event title",
  description: "Event description",
  audience: "Who is it for?",
  outcome: "What will attendees learn, do, or gain?",
  speakers: "Speakers and relevant experience",
  equipment: "Equipment or accessibility needs (optional)",
};
export function proposalFields(format: string) {
  if (!networking.includes(format)) return fields;
  return {
    ...fields,
    audience: "Who should attend?",
    connections: "Who will attendees have the opportunity to meet?",
    introductions: "How will you facilitate introductions?",
    outcome: "What should attendees walk away with?",
    speakers: "Who will facilitate the event? Include relevant experience.",
  };
}
export type Proposal = Record<keyof typeof fields, string> & Partial<Record<"connections" | "introductions", string>>;
export type Slot = { room: string; starts: string; ends: string };
export function options(tier: number, busy: Slot[], now = Date.now()) {
  const plan = packages[tier];
  const slots: Slot[] = [];
  if (!plan) return slots;
  for (const day of [27, 28]) {
    // Baltimore observes EDT (UTC−4) on these two dates.
    for (let hour = 9; hour + plan.hours <= 17; hour++) {
      const start = Date.UTC(2027, 3, day, hour + 4);
      const end = start + plan.hours * 3600000;
      if (start <= now || busy.some(s => s.room === plan.room &&
        Date.parse(s.starts) < end && Date.parse(s.ends) > start)) continue;
      slots.push({ room: plan.room, starts: new Date(start).toISOString(), ends: new Date(end).toISOString() });
    }
  }
  return slots;
}

const zone = { timeZone: "America/New_York" };
const date = new Intl.DateTimeFormat("en-US", { ...zone, weekday: "short", month: "short", day: "numeric" });
const time = new Intl.DateTimeFormat("en-US", { ...zone, hour: "numeric", minute: "2-digit" });
export function when(s: Slot) {
  const start = new Date(s.starts);
  return date.format(start) + " · " + time.format(start) + " – " + time.format(new Date(s.ends)) + " ET";
}

export function parseProposal(data: Partial<Proposal>, tier: number): Proposal | null {
  if (!data?.format || !packages[tier]?.formats.includes(data.format)) return null;
  const result = {} as Proposal;
  for (const key of Object.keys(proposalFields(data.format)) as (keyof Proposal)[]) {
    const value = data?.[key];
    if (typeof value !== "string" || value.length > (["title","email","name","organization"].includes(key) ? 160 : 1200)) return null;
    if (key !== "equipment" && !value.trim()) return null;
    result[key] = value.trim();
  }
  return /^[^@\s,;<>]+@[^@\s,;<>]+\.[^@\s,;<>]+$/.test(result.email) ? result : null;
}
