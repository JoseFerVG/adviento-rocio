export type RedeemedVouchersMap = Record<number, string>;

const OPENED_DAYS_KEY = 'adviento_rocio_opened_days';
const REDEEMED_VOUCHERS_KEY = 'adviento_rocio_redeemed_vouchers';

function safeGetItem(key: string): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetItem(key: string, value: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

function safeRemoveItem(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Reads the persisted list of opened day numbers (1..25), deduplicated and sorted.
 */
export function getOpenedDays(): number[] {
  const raw = safeGetItem(OPENED_DAYS_KEY);
  if (!raw) return [];

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const valid = parsed
      .filter((n): n is number => typeof n === 'number' && Number.isInteger(n) && n >= 1 && n <= 25);
    return Array.from(new Set(valid)).sort((a, b) => a - b);
  } catch {
    return [];
  }
}

/**
 * Persists the opened days list safely.
 */
export function saveOpenedDays(days: number[]): number[] {
  const normalized = Array.from(
    new Set(days.filter((n) => Number.isInteger(n) && n >= 1 && n <= 25))
  ).sort((a, b) => a - b);
  safeSetItem(OPENED_DAYS_KEY, JSON.stringify(normalized));
  return normalized;
}

/**
 * Marks a day as opened and returns the updated sorted array.
 */
export function markDayOpened(day: number): number[] {
  const current = getOpenedDays();
  if (current.includes(day)) return current;
  return saveOpenedDays([...current, day]);
}

/**
 * Checks whether a day has already been opened.
 */
export function isDayOpened(day: number): boolean {
  return getOpenedDays().includes(day);
}

/**
 * Reads the persisted map of redeemed vouchers: `{ [day]: isoTimestamp }`.
 */
export function getRedeemedVouchers(): RedeemedVouchersMap {
  const raw = safeGetItem(REDEEMED_VOUCHERS_KEY);
  if (!raw) return {};

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};

    const result: RedeemedVouchersMap = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      const dayNum = Number(key);
      if (Number.isInteger(dayNum) && dayNum >= 1 && dayNum <= 25 && typeof value === 'string') {
        result[dayNum] = value;
      }
    }
    return result;
  } catch {
    return {};
  }
}

/**
 * Persists the redeemed vouchers map safely.
 */
export function saveRedeemedVouchers(vouchers: RedeemedVouchersMap): RedeemedVouchersMap {
  safeSetItem(REDEEMED_VOUCHERS_KEY, JSON.stringify(vouchers));
  return vouchers;
}

/**
 * Marks a day's voucher as redeemed with an ISO timestamp and returns the updated map.
 */
export function markVoucherRedeemed(
  day: number,
  isoTimestamp: string = new Date().toISOString()
): RedeemedVouchersMap {
  const current = getRedeemedVouchers();
  const updated: RedeemedVouchersMap = {
    ...current,
    [day]: isoTimestamp,
  };
  return saveRedeemedVouchers(updated);
}

/**
 * Checks whether a day's voucher has been redeemed.
 */
export function isVoucherRedeemed(day: number): boolean {
  const current = getRedeemedVouchers();
  return typeof current[day] === 'string';
}

/**
 * Clears all persisted Advent calendar progress (opened days and redeemed vouchers).
 */
export function clearCalendarStorage(): void {
  safeRemoveItem(OPENED_DAYS_KEY);
  safeRemoveItem(REDEEMED_VOUCHERS_KEY);
}
