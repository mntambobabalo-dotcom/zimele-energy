function validDate(value) {
  return (
    typeof value === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(`${value}T00:00:00Z`)) &&
    new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) === value
  );
}

function validSource(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !!url.hostname && !url.username && !url.password;
  } catch {
    return false;
  }
}

// A missing quote is never converted to R0.00 or advertised as a live price.
export function normaliseFuelFeed(payload, now = new Date()) {
  if (!payload || !Array.isArray(payload.prices)) throw new Error('Invalid price feed.');
  const prices = payload.prices
    .filter(
      (item) =>
        item &&
        typeof item === 'object' &&
        ['50ppm', '500ppm'].includes(item.grade) &&
        ['coastal', 'inland'].includes(item.region) &&
        typeof item.priceZarPerLitre === 'number' &&
        Number.isFinite(item.priceZarPerLitre) &&
        item.priceZarPerLitre > 0 &&
        validDate(item.effectiveDate) &&
        item.effectiveDate <= now.toISOString().slice(0, 10) &&
        typeof item.sourceUrl === 'string' &&
        validSource(item.sourceUrl),
    )
    .map((item) => ({
      ...item,
      stale: now.getTime() - Date.parse(`${item.effectiveDate}T00:00:00Z`) > 45 * 86400000,
    }));
  // Historical feeds can contain several months. Keep one latest record per grade/region.
  const latest = new Map();
  for (const price of prices) {
    const key = `${price.grade}-${price.region}`;
    if (!latest.has(key) || price.effectiveDate > latest.get(key).effectiveDate)
      latest.set(key, price);
  }
  return { prices: [...latest.values()] };
}
export function formatFuelPrice(value) {
  return new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR' }).format(value);
}
export function formatFuelDate(value) {
  return new Intl.DateTimeFormat('en-ZA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${value}T00:00:00Z`));
}
