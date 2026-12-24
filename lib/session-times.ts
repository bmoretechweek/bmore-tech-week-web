// Minutes after midnight in Baltimore. Shared activities span both rooms.
type Block = readonly [start: number, featured: string, community?: string, kind?: "panel" | "lunch"];

function day(tuesday: boolean, morning: string, afternoon: string, lunch: string): Block[] {
  const opening: Block[] = tuesday ? [
    [585, "Welcome remarks", "—"],
    [600, "Opening keynote", "—"],
    [620, "Transition & introductions", "—"],
  ] : [
    [600, "Welcome remarks", "—"],
    [615, "Community introductions", "—"],
  ];
  let event = tuesday ? 0 : 4;
  let community = tuesday ? 0 : 6;
  const eventHost = () => "Signature Host " + String(++event).padStart(2, "0");
  const communityHost = () => "Community Host " + String(++community).padStart(2, "0");
  return [
    [540, "Breakfast & networking", "Open coworking"],
    ...opening,
    [630, morning, communityHost(), "panel"],
    [660, "Break"],
    [675, eventHost(), communityHost()],
    [705, "Break"],
    [720, lunch, undefined, "lunch"],
    [780, eventHost(), communityHost()],
    [810, "Break"],
    [825, eventHost(), communityHost()],
    [855, "Coffee & networking"],
    [885, afternoon, communityHost(), "panel"],
    [915, "Break"],
    [930, tuesday ? "Presenting Host" : eventHost(), communityHost()],
    [960, tuesday ? "Meet the speakers & networking" : "Closing networking & brand activations", "Open networking"],
  ];
}

export const programDays = [
  {
    date: "Tuesday, April 27",
    blocks: day(
      true,
      "Breaking Into Tech Without Starting Over",
      "Cybersecurity, GovTech & Maryland’s Hidden Career Opportunities",
      "Degrees, Certifications or Experience — What Actually Gets You Hired?",
    ),
  },
  {
    date: "Wednesday, April 28",
    blocks: day(
      false,
      "The AI Era: Innovation, Security & the Future of Work",
      "Panel with the Greater Baltimore Committee · Topic to be announced",
      "Bootstrapping, Grants or Venture Capital — How Should You Fund Your Business?",
    ),
  },
];

export const programEnd = 17 * 60;

export function clockTime(minutes: number) {
  const hour = Math.floor(minutes / 60);
  return `${hour % 12 || 12}:${String(minutes % 60).padStart(2, "0")} ${hour < 12 ? "AM" : "PM"}`;
}

export const roomLimits = "Featured sessions seat up to 75 people. Community sessions seat up to 20.";


type HostedSession = { title: string; host: string };

export const hostedSessions: Partial<Record<string, HostedSession>> = {
  "Community Host 02": {
    title: "Beyond the Password: Careers in Cybersecurity, Encryption & AI",
    host: "Tonia Webster",
  },
  "Community Host 04": {
    title: "Cyber Hygiene",
    host: "Dontae Tyler",
  },
  "Presenting Host": {
    title: "Speed Networking Roundtable",
    host: "Kenneth Groom",
  },
  "Community Host 08": {
    title: "AI Marketing for Small Businesses",
    host: "Quintel",
  },
  "Signature Host 06": {
    title: "From Idea to App: Building a Tech Startup Around Something You Love",
    host: "Donnisha Davis · Flixmate",
  },
  "Community Host 10": {
    title: "From Idea to Exit: Lessons from Building Technology Companies",
    host: "Andrew Owlett · Fire Tower Collective Holdings",
  },
};
