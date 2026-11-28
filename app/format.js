// Small formatting helpers shared by the views: money, discount maths and
// the check time. No network, no dependencies.

export const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const usd = (n) =>
  `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;

export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);

export const saved = (d) => d.was - d.price;

export const checkedAt = (iso) =>
  new Date(iso).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'UTC',
  }) + ' UTC';

// The "really a deal?" verdict. An all-time low a source named beats any
// percentage; otherwise the cut itself decides. The evidence for the call is
// the deal's own `why` text, shown next to the badge.
export function verdictOf(d) {
  const pct = percentOff(d);
  if (d.allTimeLow) return { label: 'New low', tone: 'best', blurb: `Lowest price a source has reported — ${pct}% under list.` };
  if (pct >= 45) return { label: 'Strong deal', tone: 'strong', blurb: `${pct}% under the usual price — a deep cut.` };
  if (pct >= 25) return { label: 'Good deal', tone: 'good', blurb: `${pct}% under the usual price — a real saving.` };
  return { label: 'Routine sale', tone: 'routine', blurb: `Only ${pct}% under the usual price — worth it only if you were buying anyway.` };
}

// Verdict rank for "best first" sorting: new lows first, routine sales last.
export function verdictRank(d) {
  if (d.allTimeLow) return 0;
  const pct = percentOff(d);
  if (pct >= 45) return 1;
  if (pct >= 25) return 2;
  return 3;
}
