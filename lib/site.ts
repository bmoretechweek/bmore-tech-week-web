import type { Metadata } from "next";

/**
 * Editable content for Baltimore Tech Week 2027.
 * Add confirmed sessions, exhibitors, sponsors, and partner events here.
 * Do not add a partner event until the partnership, time, and capacity are confirmed.
 * Baltimore Tech Week runs Monday, April 26 through Wednesday, April 28, 2027.
 * Set phase to "live" during the week to turn the homepage into the attendee view.
 */

export const sponsorCallUrl = "https://calendar.app.google/C69vNmaccTAaAgbf7";

/** Festival pass checkout. Set NEXT_PUBLIC_TICKET_URL (Luma / Eventbrite / Stripe) before launch. */
export const ticketPrice = "$30";
export const ticketSalesOpen = false;
export const ticketUrl = ticketSalesOpen ? process.env.NEXT_PUBLIC_TICKET_URL?.trim() || "" : "";

/** Primary nav CTA while checkout is closed (disabled). */
export const ticketsSoonLabel = "Passes are not on sale yet.";
export const closingVenue = {
  name: "Unity Bar & Restaurant",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Unity%20Bar%20%26%20Restaurant%2C%20Baltimore%2C%20MD",
};
export const passCoverage = "Your pass includes the April 26 kickoff, the main festival program on April 27–28, and the closing celebration.";
export const independentEvents = "Independent events are separate. Some are free and others require a paid ticket.";
export const ticketsSoonHint = "Baltimore Tech Week · April 26–28, 2027 · Baltimore, MD";

/** Community “Fund a seat” sponsorship is currently hidden. */
export const communitySponsorLive = false;

/** Grassroots community sponsor amounts. Every $50 funds one student or laid-off pass. */
export const communitySponsorAmounts = [25, 50, 75, 100, 150, 200, 250] as const;
export const communitySponsorSeatCost = 50;

export const communitySponsorCopy = {
  kicker: "Community Sponsor",
  title: "Fund a seat",
  lede: "Every $50 puts a student or a laid-off neighbor in the room at Baltimore Tech Week.",
  belief:
    "Not everyone has $500, $1,000, or $5,000+ to give a festival. We’re building this for Baltimore, so give what you can, from $25 up. The community starts with us first. Opportunities get made when we pull resources together, little by little.",
  cta: "Checkout coming soon",
  note: "Checkout will be added soon. You can still pick an amount to see how many seats it funds.",
};

export const sponsorPaths = [
  {
    href: "/partners",
    title: "Sponsor as a company",
    text: "Sponsorships start at $250. Support the festival’s talks and workshops.",
    tone: "corporate" as const,
  },
] as const;

const festivalTheme = "Technology Creates Opportunity.";

export const site = {
  name: "Baltimore Tech Week",
  year: 2027,
  url: "https://www.bmoretechweek.com",
  email: "team@bmoretechweek.com",
  instagram: "https://www.instagram.com/bmoretechwk",
  linkedin: "https://www.linkedin.com/company/baltimore-tech-wk",
  phase: "preview" as "preview" | "live",
  liveDay: "tuesday" as DayId,
  dates: "April 26–28, 2027",
  when: "",
  where: "Baltimore, Maryland",
  tagline: festivalTheme,
  promise: festivalTheme,
  headline: festivalTheme,
  sell: "Explore a career in tech, try a tool for your business, or meet someone in Baltimore who can help with your project.",
  ticketLine: ticketsSoonHint,
  idea: festivalTheme,
  positioning: "A three-day festival where Baltimore comes together to explore careers, learn new skills, and start businesses.",
  room: "Technology professionals, founders, entrepreneurs, creatives, students, and community leaders come together to learn, build, connect, and celebrate.",
  roomHeadline: "Meet the people building businesses and teaching tech in Baltimore.",
  roomKicker: "Who you’ll meet",
  identityTitle: "Technology is for everyone.",
  identityLede:
    "Discover what technology can do for your work and your community. Learn by doing, meet people across Baltimore, and leave with ideas you can use.",
  passes: "Get the pass",
  whyHeadline: "New ideas. Useful skills. Real connections.",
  whyLede: "Try something hands-on, hear how technology is changing work and daily life, and meet people who can help you take your next step.",
  venueShort: "4MLK · 4 N Martin Luther King Jr Blvd, Baltimore, MD 21201",
};
/** Founder story. Lives on About. Keep the homepage short. */
export const founderStory = {
  title: "Why Baltimore Tech Week Exists",
  name: "Khalif Cooper",
  linkedin: "https://www.linkedin.com/in/kcooperdev/",
  paragraphs: [
    "Khalif Cooper founded Baltimore Tech Week after growing up in Philadelphia and living in Atlanta, where he watched the city transform into a tech powerhouse over more than fifteen years.",
    "He discovered technology as a career while working as a food server at a tech conference. A theater grad with no formal background in the field, he taught himself from a laptop, showed up at events, and put his work in front of people. When there wasn’t a path, he built one.",
    "Having spent nearly every summer in Baltimore growing up, he had long been drawn to the city’s culture. More than five years ago, a job brought him here for good. While living and building locally, he recognized the same potential he had seen in Atlanta: the builders are already here.",
    "That belief shaped everything that followed: helping people break into tech, building community, and growing a Baltimore-rooted network past 1,200 people. Now, that work culminates in gathering the ecosystem for three days each spring.",
    "His motto is simple: It’s never too late to start, and you’re never too old to build. The key is to keep showing up.",
    "Baltimore Tech Week exists to make space for Baltimore’s technology community to learn, build, connect, and celebrate together.",
  ],
};

export const festTargets = [
  "300+ attendees",
  "30 sessions",
  "3 days",
  "Three technology pillars",
  "Hands-on workshops",
];

export const eventCategories = [
  "Careers & Talent",
  "Startups & Entrepreneurship",
  "Building Technology",
  "Technology & Community",
] as const;

export const programmingTopics = [
  "AI & Machine Learning",
  "Cybersecurity",
  "Software & Engineering",
  "Gaming",
  "Design & Creativity",
  "Startups & Entrepreneurship",
  "Health Tech",
  "Government Tech",
  "Emerging Technology",
] as const;

export const programmingAreas = [
  "AI & automation",
  "Software & product",
  "Cybersecurity",
  "Health & life sciences",
  "Data, GovTech & entrepreneurship",
] as const;

export const speakExamples = [
  "Modernizing legacy systems in government",
  "Shipping generative AI into production",
  "Threat intelligence for critical infrastructure",
  "Cloud security patterns that actually hold",
  "Building a GovTech company that sells",
  "AI engineering beyond the demo",
  "Zero-trust architecture for public systems",
  "What VCs look for in AI and cyber founders",
];

export type DayId = "monday" | "tuesday" | "wednesday";
export type DayPart = "morning" | "afternoon" | "evening";
export type Place = "hq" | "partner";

export type DayStopKind = "hq" | "pause" | "city";

export type DayPlace = {
  name: string;
  line: string;
  href?: string;
};

export type DayStop = {
  id: string;
  when: string;
  where: string;
  title: string;
  text: string;
  kind: DayStopKind;
  pair?: string;
  places?: DayPlace[];
};

export type Pillar = {
  id: DayId;
  day: string;
  date: string;
  name: string;
  night: string;
  question: string;
  tagline?: string;
  summary: string;
  purpose: string;
  stops: DayStop[];
};

export const pillars: Pillar[] = [
  {
    id: "monday",
    day: "Monday",
    date: "Monday",
    name: "Monday",
    night: "Baltimore Tech Week kickoff",
    question: "Who will you meet?",
    tagline: "Official Kickoff",
    summary: "Meet Baltimore’s tech community over coffee and music. Share what you’re working on or what you’d like to learn.",
    purpose: "Kickoff details to be announced.",
    stops: [],
  },
  {
    id: "tuesday",
    day: "Tuesday",
    date: "Tuesday",
    name: "Tuesday",
    night: "Learn",
    question: "What will you build?",
    tagline: "Tech Week Events",
    summary: "Explore talks, workshops, panels, and meetups hosted by local organizations. Discover new career paths, startups, and emerging technologies.",
    purpose: "Full programming to be announced.",
    stops: [],
  },
  {
    id: "wednesday",
    day: "Wednesday",
    date: "Wednesday",
    name: "Wednesday",
    night: "Community celebration",
    question: "What will you take with you?",
    tagline: "Tech Week Finale",
    summary: "Spend the day with local founders and community groups, then meet up at Unity to celebrate the end of Tech Week.",
    purpose: `Closing celebration at ${closingVenue.name}.`,
    stops: [],
  },
];

/** Broad programming areas across Baltimore Tech Week. */
export const techPillars = [
  {
    id: "tuesday",
    label: "Build",
    name: "Engineering & Artificial Intelligence",
    text: "Explore how technology gets built, from software engineering and AI to product management and entrepreneurship.",
    focus: [
      "Software engineering",
      "Artificial intelligence",
      "Product management",
      "Entrepreneurship",
    ],
  },
  {
    id: "wednesday",
    label: "Design & Deliver",
    name: "Product, UX & Public Interest Tech",
    text: "Shape useful, accessible experiences across digital products, government technology, and healthcare.",
    focus: [
      "Product management",
      "UX and design",
      "GovTech",
      "HealthTech",
    ],
  },
  {
    id: "monday",
    label: "Secure & Discover",
    name: "Cybersecurity & Life Sciences",
    text: "Examine how technology protects critical systems and advances discovery in life sciences.",
    focus: [
      "Cybersecurity",
      "Life sciences",
      "Security engineering",
      "Emerging technologies",
    ],
  },
] as const;

/** @deprecated Use techPillars. Kept for any leftover imports. */
export const tracks = techPillars.map((pillar) => ({
  name: pillar.name,
  text: pillar.text,
}));

export const programmingSummary = "Program details are being confirmed. Session announcements are coming soon.";

export const sponsorAudience = [
  "Technology professionals",
  "Founders and entrepreneurs",
  "Creatives and students",
  "Community leaders and remote workers",
  "Product, UX, and design practitioners",
  "Technology executives and investors",
];

/** Confirmed founding supporters only. Add a name when the partnership is real. */
export const foundingSupporters: { name: string; role: string }[] = [];

export const scheduleExperiences = "Baltimore Tech Week brings three days of technology, learning, and connection to Baltimore April 26–28, 2027. Full programming to be announced.";

export const hq = {
  venue: "4MLK",
  websiteUrl: "",
  street: "4 N Martin Luther King Jr Blvd",
  cityLine: "Baltimore, MD 21201",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=4MLK%2C%204%20N%20Martin%20Luther%20King%20Jr%20Blvd%2C%20Baltimore%2C%20MD%2021201",
  holds: [
    "Registration and check-in",
    "Talks and workshops",
    "Main programming",
    "Workshops",
    "Talks",
    "Networking",
    "Sponsor experiences",
    "Selected evening programming",
  ],
};

export const waysIn: { href: string; title: string; text: string }[] = [
  {
    href: "/partners",
    title: "Sponsor",
    text: communitySponsorLive
      ? "Community gifts and company sponsorships start at $250."
      : "Sponsorships start at $250. Book a call to find the right fit.",
  },
];

export const nav = {
  primary: [
    { href: "/", label: "Home" },
    { href: "/#why-baltimore", label: "About" },
    { href: "/schedule", label: "Festival Guide" },
    { href: "/partners", label: "Host an Event" },
    { href: "/faq", label: "FAQ" },
    { href: "/tickets", label: ticketUrl ? "Get Tickets" : "Tickets" },
  ],
};

export type ScheduleItem = {
  id: string;
  day: DayId;
  time: string;
  title: string;
  description: string;
  speakers: string[];
  venue: string;
  category: string;
  registration: string;
  place: Place;
  part: DayPart;
};

/** Confirmed sessions only. Leave empty until programming is set. */
export const schedule: ScheduleItem[] = [];

export type Exhibitor = {
  name: string;
  url?: string;
};

/** Confirmed exhibitors only. */
export const exhibitors: Exhibitor[] = [];

export type SponsorPackage = {
  id: string;
  name: string;
  price?: string;
  summary: string;
  includes: string[];
};

/**
 * Draft 2027 sponsorship packages. Confirm delivery details before agreement.
 */
export const sponsorPackages: SponsorPackage[] = [
  {
    id: "community",
    name: "Community Sponsor",
    price: "$250",
    summary: "Put your name behind the festival and attend in person.",
    includes: [
      "Logo on the Baltimore Tech Week sponsor page",
      "Official Baltimore Tech Week brand kit to promote your sponsorship",
      "Inclusion in a shared sponsor thank-you",
      "1 festival pass",
    ],
  },
  {
    id: "supporting",
    name: "Supporting Sponsor",
    price: "$500",
    summary: "Introduce your team to the festival audience on social media.",
    includes: [
      "Everything in Community",
      "Larger logo placement on the sponsor page",
      "One dedicated social media spotlight",
      "2 festival passes",
    ],
  },
  {
    id: "presenting",
    name: "Presenting Sponsor",
    price: "$1,000",
    summary: "Get top billing online and recognition during a main session.",
    includes: [
      "Everything in Supporting",
      "Top logo placement on the website and sponsor page",
      "Recognition during a main festival session",
      "4 festival passes",
    ],
  },
];

export const sponsorLeadPrivacyNote =
  "To protect attendee privacy, we never distribute unconsented email lists. On-site lead capture is limited to attendees who voluntarily check in at a sponsor table.";

export const partnerFilters = [
  "All",
  "Networking",
  "GovTech",
  "AI",
  "Cybersecurity",
  "Startups",
  "Community",
] as const;

export type PartnerFilter = (typeof partnerFilters)[number];

export type PartnerEvent = {
  id: string;
  name: string;
  host: string;
  venue: string;
  neighborhood: string;
  date: string;
  time: string;
  description: string;
  category: Exclude<PartnerFilter, "All">;
  capacity: string;
  ticket: string;
  rsvpUrl?: string;
  day?: DayId;
};

/** Confirmed partner events only. */
export const partnerEvents: PartnerEvent[] = [];

export type ExploringVenue = {
  id: string;
  name: string;
  neighborhood: string;
  address: string;
  focus: string;
  categories: Exclude<PartnerFilter, "All">[];
  possible: string[];
};

/**
 * Venues in conversation. These are not confirmed Tech Week events.
 * Move a venue into `partnerEvents` only after details are confirmed.
 */
export const exploringVenues: ExploringVenue[] = [
  {
    id: "spark",
    name: "Spark Baltimore",
    neighborhood: "Downtown",
    address: "8 Market Place, Baltimore, MD 21202",
    focus: "Founders",
    categories: ["Startups", "Networking"],
    possible: [
      "Founders",
      "Entrepreneurship",
      "Startups",
      "Founder networking",
      "Startup ecosystem conversations",
    ],
  },
  {
    id: "gallery",
    name: "1023 W Baltimore St Art Gallery",
    neighborhood: "Poppleton",
    address: "1023 W Baltimore St, Baltimore, MD 21223",
    focus: "Community gathering",
    categories: ["Community", "Networking"],
    possible: [
      "Community gathering",
      "Networking",
      "Creative showcases",
      "After-hours programming",
    ],
  },
  {
    id: "jerk-at-nite",
    name: "Jerk At Nite",
    neighborhood: "Downtown",
    address: "21 N Eutaw St, Baltimore, MD 21201",
    focus: "Social",
    categories: ["Networking", "Community"],
    possible: [
      "Networking",
      "Social gathering",
      "Food",
      "Community",
      "After-hours programming",
    ],
  },
];

export function formatPrice(amount: number) {
  return `$${amount}`;
}

export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      siteName: site.name,
      url: path,
      title: `${title} · ${site.name} ${site.year}`,
      description,
    },
    twitter: {
      title: `${title} · ${site.name} ${site.year}`,
      description,
    },
  };
}

export const homeDescription =
  `${site.idea} Join Baltimore Tech Week, April 26–28, 2027, for two days of community-hosted events following the official kickoff.`;
