/** Parse legacy editorial dates (e.g. 2nd December 2026) consistently in UTC. */
export function articleTimestamp(value?: string | null): number {
  if (!value) return NaN;
  const clean = value.trim().replace(/\b(\d{1,2})(st|nd|rd|th)\b/gi, "$1");
  const match = clean.match(/^(\d{1,2})\s+([a-z]+)\s+(\d{4})$/i);
  if (match) {
    const months = "january february march april may june july august september october november december".split(" ");
    const month = months.indexOf(match[2].toLowerCase());
    if (month < 0) return NaN;
    const day = Number(match[1]);
    const date = new Date(Date.UTC(Number(match[3]), month, day));
    return date.getUTCDate() === day && date.getUTCMonth() === month ? date.getTime() : NaN;
  }
  return Date.parse(clean);
}

export function newestFirst(a: { date?: string }, b: { date?: string }): number {
  const time = (value?: string) => {
    const t = articleTimestamp(value);
    return Number.isFinite(t) ? t : -Infinity;
  };
  const x = time(a.date), y = time(b.date);
  return x === y ? 0 : y > x ? 1 : -1;
}
