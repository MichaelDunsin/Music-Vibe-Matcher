// Keep this route independent of paid inference so the public demo remains usable.
// We return the same label and score arrays the existing Spotify flow expects.
const cuesByMood = {
  happy: /\b(?:happy|joy(?:ful)?|cheerful|upbeat|thrilled|delighted|great day|good mood|on top of the world)\b/g,
  sad: /\b(?:sad|unhappy|down|depressed|heartbroken|lonely|miserable|cry(?:ing)?|grief|low mood|lost someone)\b/g,
  angry: /\b(?:angry|furious|mad|frustrated|irritated|annoyed|pissed off|fed up)\b/g,
  nervous: /\b(?:nervous|anxious|worried|stressed(?: out)?|overwhelmed|scared|uneasy|on edge|burnt out|burned out)\b/g,
  calm: /\b(?:calm|relax(?:ed|ing)?|chill(?:ing)?|peaceful|serene|sleepy|tired|slow down|wind down|unwind|need a break)\b/g,
  romantic: /\b(?:romantic|in love|date night|crush|love songs|falling for)\b/g,
  confident: /\b(?:confident|proud|empowered|fearless|unstoppable|in control|like a boss)\b/g,
  grateful: /\b(?:grateful|thankful|blessed|appreciative|gratitude)\b/g,
  energetic: /\b(?:energetic|energy|excited|pumped|hyped|motivated|motivation|workout|gym|danc(?:e|ing)|party|get moving|fired up)\b/g,
  nostalgic: /\b(?:nostalgic|nostalgia|throwbacks?|old times|good old days|childhood|reminisc(?:e|ing)|miss the old days|looking back)\b/g,
};

const negation = /\b(?:not|never|no|don't|doesn't|didn't|isn't|aren't|wasn't|can't|cannot|hardly)\b/;

export function matchMood(sentence) {
  const clauses = sentence.toLowerCase().replaceAll("’", "'")
    .split(/[,;.!?]|\b(?:but|though|however|although)\b/);
  const ranked = Object.entries(cuesByMood)
    .map(([label, cues]) => {
      const matches = new Set();
      for (const clause of clauses) {
        for (const match of clause.matchAll(cues)) {
          const before = clause.slice(0, match.index).trim().split(/\s+/).slice(-3).join(" ");
          if (!negation.test(before)) matches.add(match[0]);
        }
      }
      return { label, weight: matches.size };
    })
    .filter(({ weight }) => weight > 0)
    .sort((a, b) => b.weight - a.weight);

  if (!ranked.length) return { labels: ["calm"], scores: [0] };

  const top = ranked.filter(({ weight }) => weight === ranked[0].weight).slice(0, 3);
  const total = ranked.reduce((sum, { weight }) => sum + weight, 0);
  return {
    labels: top.map(({ label }) => label),
    scores: top.map(({ weight }) => weight / total),
  };
}

export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ message: "Only POST requests allowed" });
  }

  const sentence = req.body?.sentence;
  if (typeof sentence !== "string" || !sentence.trim() || sentence.length > 500) {
    return res.status(400).json({ message: "Enter a mood of 1 to 500 characters" });
  }

  return res.status(200).json({ emotions: matchMood(sentence.trim()) });
}
