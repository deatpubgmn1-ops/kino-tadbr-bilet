const UZ_MONTHS = [
  'yanvar',
  'fevral',
  'mart',
  'aprel',
  'may',
  'iyun',
  'iyul',
  'avgust',
  'sentabr',
  'oktabr',
  'noyabr',
  'dekabr',
];

const UZ_WEEKDAYS = [
  'Yakshanba',
  'Dushanba',
  'Seshanba',
  'Chorshanba',
  'Payshanba',
  'Juma',
  'Shanba',
];

export function formatUzs(amount: number): string {
  const formatted = new Intl.NumberFormat('uz-UZ').format(amount).replace(/,/g, ' ');
  return `${formatted} so‘m`;
}

export function formatUzDate(isoDate: string): string {
  const [yearStr, monthStr, dayStr] = isoDate.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);
  if (!year || !month || !day) return isoDate;
  return `${day}-${UZ_MONTHS[month - 1]}, ${year}`;
}

export function formatUzShortDate(isoDate: string): string {
  const [yearStr, monthStr, dayStr] = isoDate.split('-');
  const month = Number(monthStr);
  const day = Number(dayStr);
  if (!yearStr || !month || !day) return isoDate;
  return `${day}-${UZ_MONTHS[month - 1]}`;
}

export function getUzWeekday(isoDate: string): string {
  const [yearStr, monthStr, dayStr] = isoDate.split('-');
  const d = new Date(Number(yearStr), Number(monthStr) - 1, Number(dayStr));
  if (Number.isNaN(d.getTime())) return '';
  return UZ_WEEKDAYS[d.getDay()];
}

export function getMinPriceUzs(tiers: { priceUzs: number }[]): number {
  if (!tiers.length) return 0;
  return Math.min(...tiers.map((t) => t.priceUzs));
}

export const REFERENCE_TODAY = '2026-12-11';

export function isWithinDays(isoDate: string, days: number): boolean {
  const base = new Date(`${REFERENCE_TODAY}T00:00:00`);
  const target = new Date(`${isoDate}T00:00:00`);
  const diffMs = target.getTime() - base.getTime();
  const diffDays = diffMs / (1000 * 60 * 60 * 24);
  return diffDays >= 0 && diffDays <= days;
}

export function isSameMonth(isoDate: string, monthOffset = 0): boolean {
  const base = new Date(`${REFERENCE_TODAY}T00:00:00`);
  const targetMonth = new Date(base.getFullYear(), base.getMonth() + monthOffset, 1);
  const target = new Date(`${isoDate}T00:00:00`);
  return (
    target.getFullYear() === targetMonth.getFullYear() &&
    target.getMonth() === targetMonth.getMonth()
  );
}
