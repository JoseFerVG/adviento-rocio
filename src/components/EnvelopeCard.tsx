import { useEffect, useRef } from 'react';
import { Lock, MailOpen, Music, Ticket } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import type { DayContent, SurpriseType } from '../types/calendar';
import { formatSpanishAdventDate } from '../utils/dates';

interface EnvelopeCardProps {
  dayContent: DayContent;
  isUnlocked: boolean;
  isOpened: boolean;
  isToday: boolean;
  shakeCount: number;
  onSelect: (day: DayContent) => void;
  onLockedTap: (day: DayContent) => void;
}

function getTypeLabel(type: SurpriseType): string {
  switch (type) {
    case 'letter':
      return 'Carta';
    case 'voucher':
      return 'Vale';
    case 'song':
      return 'Canción';
  }
}

function TypeIcon({ type, className }: { type: SurpriseType; className?: string }) {
  switch (type) {
    case 'letter':
      return <MailOpen className={className} aria-hidden="true" />;
    case 'voucher':
      return <Ticket className={className} aria-hidden="true" />;
    case 'song':
      return <Music className={className} aria-hidden="true" />;
  }
}

export function EnvelopeCard({
  dayContent,
  isUnlocked,
  isOpened,
  isToday,
  shakeCount,
  onSelect,
  onLockedTap,
}: EnvelopeCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const { day, title, type } = dayContent;

  useEffect(() => {
    if (shakeCount === 0 || shouldReduceMotion) return;
    const el = cardRef.current;
    if (!el || typeof el.animate !== 'function') return;

    el.animate(
      [
        { transform: 'translateX(0px)' },
        { transform: 'translateX(-5px)' },
        { transform: 'translateX(5px)' },
        { transform: 'translateX(-3px)' },
        { transform: 'translateX(3px)' },
        { transform: 'translateX(0px)' },
      ],
      {
        duration: 320,
        easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
      }
    );
  }, [shakeCount, shouldReduceMotion]);

  const isChristmasEve = day === 24;
  const isChristmasDay = day === 25;
  const isSpecial = isChristmasEve || isChristmasDay;

  const handleClick = () => {
    if (!isUnlocked) {
      onLockedTap(dayContent);
      return;
    }
    onSelect(dayContent);
  };

  // Determine tactile card surface classes based on state and special days
  const surfaceClasses = (() => {
    if (isChristmasDay && isUnlocked) {
      return isOpened
        ? 'bg-pine text-paper border-gold/55 shadow-paper-lg'
        : 'bg-pine text-paper border-gold/75 shadow-paper-lg';
    }
    if (!isUnlocked) {
      return isSpecial
        ? 'bg-linen-deep/80 text-ink-muted border-gold/40'
        : 'bg-linen-deep/65 text-ink-muted border-gold/20';
    }
    if (isOpened) {
      return isChristmasEve
        ? 'bg-paper/95 text-ink border-pine/35 shadow-paper'
        : 'bg-paper/92 text-ink border-pine/25 shadow-paper';
    }
    // Unlocked & unopened
    return isChristmasEve
      ? 'paper-texture text-ink border-gold/65 shadow-paper'
      : 'paper-texture text-ink border-gold/45 shadow-paper';
  })();

  const spanClasses = isChristmasDay ? 'col-span-2 sm:col-span-3 lg:col-span-1' : '';

  const ariaLabel = !isUnlocked
    ? `Día ${day}, ${formatSpanishAdventDate(day)}, cerrado`
    : isOpened
      ? `Día ${day}, ${title}, abierto. Tocar para volver a leer`
      : `Día ${day}, ${formatSpanishAdventDate(day)}, listo para abrir`;

  return (
    <div ref={cardRef} className={`${spanClasses} min-w-0`}>
      <button
        type="button"
        onClick={handleClick}
        aria-label={ariaLabel}
        className={`group relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border p-4 text-left transition-[transform,border-color,box-shadow,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine touch-manipulation select-none cursor-pointer ${
          isChristmasDay ? 'min-h-[156px] sm:min-h-[168px]' : 'min-h-[152px] sm:min-h-[168px]'
        } ${surfaceClasses} ${
          isUnlocked
            ? 'hover:-translate-y-0.5 hover:shadow-paper-lg hover:border-gold/75'
            : 'hover:border-gold/35'
        }`}
      >
        {/* Subtle folded paper envelope flap hairline */}
        <svg
          aria-hidden="true"
          viewBox="0 0 200 44"
          preserveAspectRatio="none"
          className={`pointer-events-none absolute inset-x-0 top-0 h-11 w-full ${
            isChristmasDay && isUnlocked
              ? 'text-gold/30'
              : !isUnlocked
                ? 'text-ink-subtle/18'
                : 'text-gold/32'
          }`}
        >
          <path
            d="M0 0 L100 36 L200 0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>

        {/* Inner double hairline for Day 24 & Day 25 */}
        {isSpecial && (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-1.5 rounded-[12px] border ${
              isChristmasDay && isUnlocked
                ? 'border-gold/30'
                : 'border-gold/25'
            }`}
          />
        )}

        {/* Top Row: Day number + Wax seal / status badge */}
        <div className="relative z-10 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <span
              className={`block font-serif text-4xl font-medium leading-none tabular-nums sm:text-[2.6rem] ${
                isChristmasDay && isUnlocked
                  ? 'text-gold-light'
                  : !isUnlocked
                    ? 'text-ink-subtle/80'
                    : isOpened
                      ? 'text-pine'
                      : 'text-pine-dark'
              }`}
            >
              {day}
            </span>
            {isSpecial && (
              <span
                className={`mt-1 block text-xs font-medium ${
                  isChristmasDay && isUnlocked
                    ? 'text-gold-light/90'
                    : isUnlocked
                      ? 'text-burgundy'
                      : 'text-ink-subtle'
                }`}
              >
                {isChristmasEve ? 'Nochebuena' : 'Navidad'}
              </span>
            )}
          </div>

          {/* Wax Seal Badge */}
          {!isUnlocked ? (
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink-subtle/25 bg-linen/80 text-ink-subtle"
              aria-hidden="true"
            >
              <Lock className="h-3.5 w-3.5" />
            </span>
          ) : !isOpened ? (
            <span
              className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105 ${
                isChristmasDay
                  ? 'bg-gold text-pine-dark shadow-[0_3px_10px_rgba(184,147,82,0.42),inset_0_1px_1px_rgba(255,255,255,0.38)]'
                  : 'wax-seal-surface text-paper/95'
              }`}
              aria-hidden="true"
            >
              <span
                className={`absolute inset-[3px] rounded-full border ${
                  isChristmasDay
                    ? 'border-pine-dark/25 shadow-[inset_0_1px_1px_rgba(21,42,34,0.18)]'
                    : 'border-paper/28 shadow-[inset_0_1px_1.5px_rgba(36,30,26,0.35)]'
                }`}
              />
              <span
                className={`relative font-serif text-[1.1rem] font-semibold italic leading-none pr-[1px] ${
                  isChristmasDay
                    ? '[text-shadow:0_1px_0_rgba(255,255,255,0.32)]'
                    : '[text-shadow:0_1px_1.5px_rgba(36,30,26,0.5),0_-0.5px_0_rgba(255,255,255,0.2)]'
                }`}
              >
                R
              </span>
            </span>
          ) : (
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
                isChristmasDay
                  ? 'border-gold-light/45 bg-pine-soft/70 text-gold-light'
                  : 'border-pine/25 bg-pine/8 text-pine'
              }`}
              aria-hidden="true"
            >
              <TypeIcon type={type} className="h-3.5 w-3.5" />
            </span>
          )}
        </div>

        {/* Bottom Content: State-dependent editorial caption */}
        <div className="relative z-10 mt-5 min-w-0">
          {!isUnlocked ? (
            <p className="text-xs text-ink-subtle">
              {formatSpanishAdventDate(day)}
            </p>
          ) : !isOpened ? (
            <div className="flex items-center justify-between gap-2">
              <span
                className={`text-xs font-medium ${
                  isChristmasDay ? 'text-paper/90' : 'text-burgundy'
                }`}
              >
                {isToday ? 'Disponible hoy' : 'Listo para abrir'}
              </span>
              {isToday && (
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                    isChristmasDay
                      ? 'bg-gold/25 text-gold-light'
                      : 'bg-gold/20 text-pine'
                  }`}
                >
                  Hoy
                </span>
              )}
            </div>
          ) : (
            <div className="min-w-0">
              <p
                className={`line-clamp-2 font-serif text-[1.05rem] font-medium leading-snug ${
                  isChristmasDay ? 'text-paper' : 'text-ink'
                }`}
              >
                {title}
              </p>
              <p
                className={`mt-1 text-xs ${
                  isChristmasDay ? 'text-gold-light/85' : 'text-ink-subtle'
                }`}
              >
                {getTypeLabel(type)}
              </p>
            </div>
          )}
        </div>
      </button>
    </div>
  );
}
