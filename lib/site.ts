import type { Metadata } from "next";

/**
 * Editable content for Baltimore Tech Week 2027.
 * Add confirmed sessions, exhibitors, sponsors, and partner events here.
 * Do not add a partner event until the partnership, time, and capacity are confirmed.
 * Baltimore Tech Week runs Monday, April 26 through Wednesday, April 28, 2027.
 * Set phase to "live" during the week to turn the homepage into the attendee view.
 */



export const ticketAllocation = 175;
export const ticketPrice = "$50";
export const studentPrice = "$25";
export const ticketUrl = "https://getwicon.com/bmoretechweekevents/tickets";
// Add approved photos and published offers only. Empty entries stay off the site.
export const venuePhotos: Record<string, { src: string; alt: string; credit: string }> = {};
export const opportunities: { name: string; organization: string; url: string }[] = [];
export const perks: { business: string; offer: string; terms: string }[] = [];
export const studentPolicy = "You must be 18 or older and currently enrolled at a university. Use your university-issued .edu email address to purchase your pass and show a valid student ID at registration. Without it, you’ll pay the $25 difference for full $50 admission.";
export const announcements = "Sessions are announced weekly starting in January. The full schedule will be posted in February.";
export const morningVenue = {
  name: "Tribe Social Cafe",
  street: "233 E. Redwood St.",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Tribe+Social+Cafe+233+E+Redwood+St+Baltimore+MD",
};
export const kickoffVenue = {
  name: "NOLA Seafood & Spirits",
  time: "6–9 PM",
  street: "36 E. Cross St.",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=NOLA+Seafood+and+Spirits+36+E+Cross+St+Baltimore+MD",
};
export const closingVenue = {
  name: "Unity Bar & Restaurant",
  time: "6–10 PM",
  street: "111 W. Centre St.",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Unity%20Bar%20%26%20Restaurant%2C%20Baltimore%2C%20MD",
};
export const passCoverage = "Both passes include the kickoff at NOLA, two days of talks, workshops and networking at 4MLK, and the closing celebration at Unity.";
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
    "Not everyone has $500, $1,000, or $5,000+ to give to Tech Week. We’re building this for Baltimore, so give what you can, from $25 up. The community starts with us first. Opportunities get made when we pull resources together, little by little.",
  cta: "Checkout coming soon",
  note: "Checkout will be added soon. You can still pick an amount to see how many seats it funds.",
};

export const sponsorPaths = [
  {
    href: "/sponsors",
    title: "Sponsor as a company",
    text: "Support Tech Week’s talks and workshops.",
    tone: "corporate" as const,
  },
] as const;

export const ticketPricing = `${ticketPrice} general admission · ${studentPrice} for students`;
const festivalTheme = "Three days. One tech community.";

export const hostAndSponsorDeadline = {
  date: "2027-03-05",
  label: "Friday, March 5, 2027",
};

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
  positioning: "A three-day event where Baltimore comes together to explore careers, learn new skills, and start businesses.",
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
    tagline: "Connect.",
    summary: "Drop in for free coworking at Tribe. Then use your pass for the kickoff at NOLA, where you can meet the people you’ll see at 4MLK the next morning.",
    purpose: "Free public coworking followed by the evening kickoff.",
    stops: [],
  },
  {
    id: "tuesday",
    day: "Tuesday",
    date: "Tuesday",
    name: "Tuesday",
    night: "Learn",
    question: "What will you build?",
    tagline: "Learn.",
    summary: "Explore careers in cybersecurity, pick up ways to protect your accounts and join a speed networking roundtable. Bring a question for the speakers.",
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
    tagline: "Grow.",
    summary: "Hear how founders took an app from idea to launch and see how AI can help market a small business. Dress up for the closing celebration at Unity. Cocktail attire requested.",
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
export const foundingSupporters: { name: string; role: string; logo?: string }[] = [];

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
    href: "/sponsors",
    title: "Sponsor",
    text: communitySponsorLive
      ? "Support Tech Week as a company."
      : "Introduce your organization to Baltimore’s tech community.",
  },
];

export const nav = {
  primary: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/schedule", label: "Tech Week Guide" },
  ],
  involved: [
    { href: "/partners", label: "Host an Event", description: "Lead a workshop, panel or demo.", compactDescription: "Share your expertise." },
    { href: "/sponsors", label: "Become a Sponsor", description: "Invest in Baltimore’s tech community.", compactDescription: "Invest in Baltimore’s future." },
    { href: "/volunteer", label: "Volunteer", description: "Join the crew behind Tech Week.", compactDescription: "Help make Tech Week happen." },
  ],
};

export type ScheduleItem = {
  host: string;
  format: string;
  audience: string;
  outcome: string;
  accessibility?: string;
  registrationUrl?: string;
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

export const sponsorPackages = [
  {
    id: "community", name: "Community Sponsor", price: "$500",
    summary: "A linked logo on our sponsor page and recognition in a shared social thank-you.",
  },
  {
    id: "supporting", name: "Supporting Sponsor", price: "$1,000",
    summary: "Everything in Community, plus a dedicated social post and a feature in one Tech Week email.",
  },
  {
    id: "presenting", name: "Tech Week Presenting Sponsor", price: "$2,500",
    summary: "Everything in Supporting, plus prominent homepage logo placement, signage at 4MLK and a thank-you during opening remarks.",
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

export const shareImage = {
  url: "/festival-preview", width: 1200, height: 630,
  alt: "Baltimore Tech Week · April 26–28, 2027 · Baltimore’s Inner Harbor at sunset",
};

export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      images: [shareImage],
      siteName: site.name,
      url: path,
      title: `${title} · ${site.name} ${site.year}`,
      description,
    },
    twitter: {
      card: "summary_large_image",
      images: [shareImage.url],
      title: `${title} · ${site.name} ${site.year}`,
      description,
    },
  };
}

export const homeDescription =
  `Join Baltimore Tech Week, three days of workshops, talks and meetups, ${site.dates}. Beginners welcome. ${ticketPricing}.`;
