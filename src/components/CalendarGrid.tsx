import { Lock } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { DayContent } from '../types/calendar';
import {
  formatSpanishAdventDate,
  getCountdownToDay,
  isDayUnlocked,
  isTodayAdventDay,
} from '../utils/dates';
import { EnvelopeCard } from './EnvelopeCard';

interface CalendarGridProps {
  days: DayContent[];
  year: number;
  now: Date;
  previewMode: boolean;
  openedDays: number[];
  shakeCounts: Record<number, number>;
  lockedHintDay: number | null;
  onSelectDay: (day: DayContent) => void;
  onLockedTap: (day: DayContent) => void;
  onDismissHint: () => void;
}

function formatLockedCountdown(day: number, year: number, now: Date): string {
  const c = getCountdownToDay(day, year, now);
  if (c.isPast) return 'Disponible muy pronto';

  const parts: string[] = [];
  if (c.days > 0) parts.push(`${c.days} ${c.days === 1 ? 'día' : 'días'}`);
  if (c.hours > 0 || c.days > 0) parts.push(`${c.hours} h`);
  parts.push(`${c.minutes} min`);
  if (c.days === 0) parts.push(`${c.seconds} s`);

  return `Se abre el ${formatSpanishAdventDate(day)} (en ${parts.join(', ')})`;
}

export function CalendarGrid({
  days,
  year,
  now,
  previewMode,
  openedDays,
  shakeCounts,
  lockedHintDay,
  onSelectDay,
  onLockedTap,
  onDismissHint,
}: CalendarGridProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section aria-label="Calendario de 25 días" className="mx-auto max-w-5xl px-4 sm:px-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
        {days.map((dayContent) => {
          const unlocked = isDayUnlocked(dayContent.day, year, previewMode, now);
          const opened = openedDays.includes(dayContent.day);
          const today = isTodayAdventDay(dayContent.day, year, now);

          return (
            <EnvelopeCard
              key={dayContent.day}
              dayContent={dayContent}
              isUnlocked={unlocked}
              isOpened={opened}
              isToday={today}
              shakeCount={shakeCounts[dayContent.day] ?? 0}
              onSelect={onSelectDay}
              onLockedTap={onLockedTap}
            />
          );
        })}
      </div>

      {/* Gentle Floating Toast for Locked Day */}
      <AnimatePresence>
        {lockedHintDay !== null && (
          <motion.div
            key="locked-toast"
            role="status"
            aria-live="polite"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, transform: 'translateY(16px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, transform: 'translateY(12px)' }}
            transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
            className="fixed inset-x-4 bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] z-40 mx-auto max-w-md"
          >
            <button
              type="button"
              onClick={onDismissHint}
              className="flex w-full items-center gap-3 rounded-2xl border border-gold/40 bg-pine px-4 py-3 text-left text-paper shadow-paper-lg transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light touch-manipulation select-none cursor-pointer"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold-light">
                <Lock className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-serif text-base font-medium leading-tight text-paper">
                  Aún no es momento del día {lockedHintDay}
                </p>
                <p className="mt-0.5 text-xs tabular-nums text-paper/80">
                  {formatLockedCountdown(lockedHintDay, year, now)}
                </p>
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
