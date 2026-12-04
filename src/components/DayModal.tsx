import { useEffect } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { CalendarConfig, DayContent } from '../types/calendar';
import { formatSpanishAdventDate } from '../utils/dates';
import { LetterView } from './LetterView';
import { SongView } from './SongView';
import { VoucherCard } from './VoucherCard';

interface DayModalProps {
  dayContent: DayContent | null;
  config: CalendarConfig;
  redeemedAt?: string;
  onClose: () => void;
  onToggleRedeem: (day: number) => void;
}

export function DayModal({
  dayContent,
  config,
  redeemedAt,
  onClose,
  onToggleRedeem,
}: DayModalProps) {
  const shouldReduceMotion = useReducedMotion();

  // Close on Escape and prevent background scroll while open
  useEffect(() => {
    if (!dayContent) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [dayContent, onClose]);

  const isChristmasDay = dayContent?.day === 25;

  return (
    <AnimatePresence>
      {dayContent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="day-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            key="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/45 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          {/* Tactile Paper Letter Sheet */}
          <motion.div
            key={`modal-panel-${dayContent.day}`}
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, transform: 'translateY(14px) scale(0.95)' }
            }
            animate={{ opacity: 1, transform: 'translateY(0px) scale(1)' }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, transform: 'translateY(8px) scale(0.97)' }
            }
            transition={{
              duration: 0.26,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="relative z-10 flex max-h-[calc(100dvh-1.5rem)] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-gold/40 bg-paper shadow-paper-lg sm:max-h-[calc(100dvh-3rem)]"
          >
            {/* Modal Header */}
            <div
              className={`flex items-start justify-between gap-4 border-b px-5 py-4 sm:px-7 sm:py-5 ${
                isChristmasDay
                  ? 'border-gold/35 bg-pine text-paper'
                  : 'border-gold/25 bg-linen/55 text-ink'
              }`}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-serif text-xl font-medium tabular-nums ${
                    isChristmasDay
                      ? 'bg-gold text-pine-dark shadow-[0_3px_10px_rgba(184,147,82,0.4)]'
                      : 'wax-seal-surface text-paper'
                  }`}
                  aria-hidden="true"
                >
                  {dayContent.day}
                </span>

                <div className="min-w-0">
                  <p
                    className={`text-xs ${
                      isChristmasDay ? 'text-gold-light/90' : 'text-ink-subtle'
                    }`}
                  >
                    {formatSpanishAdventDate(dayContent.day)}
                  </p>
                  <h2
                    id="day-modal-title"
                    className={`font-serif text-2xl font-medium leading-tight sm:text-3xl break-words min-w-0 ${
                      isChristmasDay ? 'text-paper' : 'text-pine-dark'
                    }`}
                  >
                    {dayContent.title}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar sobre"
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-2 touch-manipulation select-none cursor-pointer ${
                  isChristmasDay
                    ? 'text-paper/85 hover:bg-pine-soft focus-visible:outline-gold-light'
                    : 'text-ink-muted hover:bg-linen-deep focus-visible:outline-pine'
                }`}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Letter Content */}
            <div className="overscroll-contain flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-7">
              {dayContent.type === 'letter' && (
                <LetterView dayContent={dayContent} senderName={config.senderName} />
              )}

              {dayContent.type === 'voucher' && (
                <VoucherCard
                  dayContent={dayContent}
                  whatsappNumber={config.whatsappNumber}
                  redeemedAt={redeemedAt}
                  onToggleRedeem={onToggleRedeem}
                />
              )}

              {dayContent.type === 'song' && (
                <SongView dayContent={dayContent} senderName={config.senderName} />
              )}
            </div>

            {/* Quiet Bottom Action Bar */}
            <div className="flex items-center justify-between gap-3 border-t border-gold/20 bg-linen/45 px-5 py-3.5 sm:px-7">
              <span className="truncate text-xs text-ink-subtle">
                {dayContent.teaser}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="shrink-0 rounded-full border border-gold/40 bg-paper px-4 py-1.5 text-sm font-medium text-pine transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] hover:bg-linen focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine touch-manipulation select-none cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
