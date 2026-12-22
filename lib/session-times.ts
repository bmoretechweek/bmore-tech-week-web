export const sessionMinutes = {
  "Tech talk": 30,
  Panel: 30,
  Workshop: 45,
  Roundtable: 45,
} as const;

type Format = keyof typeof sessionMinutes;

// Minutes after midnight in Baltimore. Both programming days use this plan.
export const dailyBlocks: readonly [number, Format, Format][] = [
  [10 * 60 + 30, "Panel", "Tech talk"],
  [11 * 60 + 15, "Workshop", "Roundtable"],
  [13 * 60, "Tech talk", "Workshop"],
  [14 * 60, "Workshop", "Roundtable"],
  [15 * 60, "Panel", "Tech talk"],
  [15 * 60 + 45, "Tech talk", "Workshop"],
];

export function clockTime(minutes: number) {
  const hour = Math.floor(minutes / 60);
  return `${hour % 12 || 12}:${String(minutes % 60).padStart(2, "0")} ${hour < 12 ? "AM" : "PM"}`;
}

export const roomLimits = "Featured sessions seat up to 75 people. Community sessions seat up to 20.";
