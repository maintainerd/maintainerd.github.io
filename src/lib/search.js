// Search over the index that the build writes to /search.json. Every entry has a title (t),
// where it belongs (w), its address (u) and its words (x).
let entries;

export async function loadIndex() {
  if (!entries) {
    const response = await fetch("/search.json");
    if (!response.ok) throw new Error(`search index: ${response.status}`);
    entries = (await response.json()).map((entry) => ({
      ...entry, title: entry.t.toLowerCase(), where: entry.w.toLowerCase(), text: entry.x.toLowerCase()
    }));
  }
  return entries;
}

const startsWord = (text, word) => {
  const at = text.indexOf(word);
  return at >= 0 && (at === 0 || /[^a-z0-9]/.test(text[at - 1]));
};

export function search(index, query, limit = 12) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const found = [];
  for (const entry of index) {
    let score = 0;
    for (const word of words) {
      const points = startsWord(entry.title, word) ? 12 : entry.title.includes(word) ? 7
        : startsWord(entry.where, word) ? 4 : startsWord(entry.text, word) ? 2 : entry.text.includes(word) ? 1 : 0;
      if (!points) { score = 0; break; }
      score += points;
    }
    if (!score) continue;
    if (entry.title === query.toLowerCase().trim()) score += 20;
    if (entry.p) score += entry.p;
    found.push([score, entry]);
  }
  return found.sort((a, b) => b[0] - a[0]).slice(0, limit).map(([, entry]) => entry);
}
