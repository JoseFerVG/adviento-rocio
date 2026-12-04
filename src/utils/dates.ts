export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
  isPast: boolean;
}

export type AdventSeasonStatus = 'before' | 'during' | 'after';

const DECEMBER_MONTH_INDEX = 11;
const MIN_ADVENT_DAY = 1;
const MAX_ADVENT_DAY = 25;

/**
 * Returns local midnight (00:00:00.000) for a given December day (1–25) in `year`.
 */
export function getDayUnlockDate(day: number, year: number): Date {
  const clampedDay = Math.min(MAX_ADVENT_DAY, Math.max(MIN_ADVENT_DAY, Math.floor(day)));
  return new Date(year, DECEMBER_MONTH_INDEX, clampedDay, 0, 0, 0, 0);
}

/**
 * Determines whether an Advent day (1–25) is unlocked according to local time.
 * - Preview mode unlocks all days.
 * - Before Dec 1 of `year`: none unlocked.
 * - During Dec 1–25 of `year`: days <= current local day are unlocked.
 * - After Dec 25 of `year`: all 25 days are unlocked.
 */
export function isDayUnlocked(
  day: number,
  year: number,
  previewMode = false,
  now: Date = new Date()
): boolean {
  if (previewMode) return true;
  if (day < MIN_ADVENT_DAY || day > MAX_ADVENT_DAY) return false;

  const currentYear = now.getFullYear();
  if (currentYear < year) return false;
  if (currentYear > year) return true;

  const currentMonth = now.getMonth();
  if (currentMonth < DECEMBER_MONTH_INDEX) return false;

  const currentDate = now.getDate();
  if (currentDate >= MAX_ADVENT_DAY) return true;

  return day <= currentDate;
}

/**
 * Returns true if `now` is literally December `day` of `year` (local time).
 */
export function isTodayAdventDay(
  day: number,
  year: number,
  now: Date = new Date()
): boolean {
  return (
    now.getFullYear() === year &&
    now.getMonth() === DECEMBER_MONTH_INDEX &&
    now.getDate() === day
  );
}

/**
 * Returns whether local time is before Dec 1, during Dec 1–25, or after Dec 25 of `year`.
 */
export function getAdventSeasonStatus(
  year: number,
  now: Date = new Date()
): AdventSeasonStatus {
  const dec1 = getDayUnlockDate(MIN_ADVENT_DAY, year);
  const dec26 = new Date(year, DECEMBER_MONTH_INDEX, MAX_ADVENT_DAY + 1, 0, 0, 0, 0);

  if (now.getTime() < dec1.getTime()) return 'before';
  if (now.getTime() >= dec26.getTime()) return 'after';
  return 'during';
}

/**
 * Returns the first locked Advent day (1..25) in local time, or null if all are unlocked.
 */
export function getNextLockedDay(year: number, now: Date = new Date()): number | null {
  for (let day = MIN_ADVENT_DAY; day <= MAX_ADVENT_DAY; day++) {
    if (!isDayUnlocked(day, year, false, now)) {
      return day;
    }
  }
  return null;
}

/**
 * Computes days, hours, minutes, and seconds remaining until `target`.
 */
export function getCountdownToDate(target: Date, now: Date = new Date()): CountdownParts {
  const diff = target.getTime() - now.getTime();
  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalMs: 0,
      isPast: true,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    totalMs: diff,
    isPast: false,
  };
}

/**
 * Computes countdown to a specific December day (1–25) in `year`.
 */
export function getCountdownToDay(
  day: number,
  year: number,
  now: Date = new Date()
): CountdownParts {
  return getCountdownToDate(getDayUnlockDate(day, year), now);
}

/**
 * Computes the next locked day and its countdown, or null if all 25 days are unlocked.
 */
export function getCountdownToNextLockedDay(
  year: number,
  now: Date = new Date()
): { day: number; countdown: CountdownParts } | null {
  const nextDay = getNextLockedDay(year, now);
  if (nextDay === null) return null;
  return {
    day: nextDay,
    countdown: getCountdownToDay(nextDay, year, now),
  };
}

/**
 * Checks if URL query string enables preview mode (`?preview=1` or `?preview=true`).
 */
export function isPreviewModeFromUrl(search?: string): boolean {
  const queryString =
    search !== undefined
      ? search
      : typeof window !== 'undefined'
        ? window.location.search
        : '';

  if (!queryString) return false;
  const params = new URLSearchParams(queryString);
  const value = params.get('preview');
  return value === '1' || value === 'true';
}

/**
 * Formats an Advent day in Spanish, e.g. "1 de diciembre".
 */
export function formatSpanishAdventDate(day: number): string {
  return `${day} de diciembre`;
}
