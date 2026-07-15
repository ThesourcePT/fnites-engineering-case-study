export const demoEntries = [
  { id: "ISL-104", title: "Neon Drift", creator: "Nova Forge", freshness: 92, engagement: 78, quality: 88, reports: 0, ownership: "claimed", verified: true },
  { id: "ISL-208", title: "Skyline Arena", creator: "Pixel Harbor", freshness: 74, engagement: 91, quality: 69, reports: 1, ownership: "unclaimed", verified: false },
  { id: "ISL-311", title: "Temple Runway", creator: "Arc North", freshness: 85, engagement: 54, quality: 76, reports: 4, ownership: "claimed", verified: false }
];

export function scoreEntry(entry, weights = { freshness: 0.3, engagement: 0.4, quality: 0.3 }) {
  const positive = entry.freshness * weights.freshness + entry.engagement * weights.engagement + entry.quality * weights.quality;
  const reportPenalty = Math.min(entry.reports * 8, 32);
  const score = Math.max(0, Math.min(100, Math.round(positive - reportPenalty)));
  const reasons = [
    entry.freshness >= 80 ? "fresh-signal" : "aging-signal",
    entry.engagement >= 75 ? "strong-engagement" : "limited-engagement",
    entry.reports > 2 ? "moderation-review" : "report-threshold-clear"
  ];
  return { score, reasons, queue: entry.reports > 2 || score < 55 };
}

export function lifecycle(entry) {
  return {
    ownership: entry.ownership,
    trust: entry.verified ? "verified" : "unverified",
    monetisation: entry.ownership === "claimed" && entry.verified ? "eligible" : "not-eligible"
  };
}
