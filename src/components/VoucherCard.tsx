import { Check, MessageCircle, RotateCcw, Ticket } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { DayContent } from '../types/calendar';
import { formatSpanishAdventDate } from '../utils/dates';

interface VoucherCardProps {
  dayContent: DayContent;
  whatsappNumber: string;
  redeemedAt?: string;
  onToggleRedeem: (day: number) => void;
  compact?: boolean;
  onOpenLetter?: (day: DayContent) => void;
}

function buildWhatsAppHref(whatsappNumber: string, text: string): string {
  const cleanNumber = whatsappNumber.replace(/[^\d]/g, '');
  const encoded = encodeURIComponent(text);
  return cleanNumber
    ? `https://wa.me/${cleanNumber}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;
}

function formatRedeemedDate(iso: string): string {
  try {
    const date = new Date(iso);
    return new Intl.DateTimeFormat('es-ES', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(date);
  } catch {
    return '';
  }
}

export function VoucherCard({
  dayContent,
  whatsappNumber,
  redeemedAt,
  onToggleRedeem,
  compact = false,
  onOpenLetter,
}: VoucherCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const voucher = dayContent.voucher;
  if (!voucher) return null;

  const isRedeemed = Boolean(redeemedAt);
  const whatsappHref = buildWhatsAppHref(whatsappNumber, voucher.whatsappText);
  const redeemedDateLabel = redeemedAt ? formatRedeemedDate(redeemedAt) : '';

  return (
    <div className="space-y-5">
      {/* Personal message above ticket in full modal view */}
      {!compact && dayContent.message && (
        <p className="text-[1.02rem] leading-[1.75] text-ink">
          {dayContent.message}
        </p>
      )}

      {/* Perforated Paper Ticket */}
      <div className="relative overflow-hidden rounded-2xl border border-gold/50 paper-texture shadow-paper">
        {/* Inner double border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 rounded-xl border border-gold/25"
        />

        {/* Top Ticket Body */}
        <div className="relative px-5 pt-5 pb-6 sm:px-6 sm:pt-6">
          {/* Redeemed Stamp Overlay */}
          {isRedeemed && (
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, transform: 'rotate(-8deg) scale(1.12)' }
              }
              animate={{ opacity: 1, transform: 'rotate(-7deg) scale(1)' }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className="pointer-events-none absolute top-4 right-4 z-20 rounded-md border-2 border-burgundy/80 bg-paper/92 px-3 py-1 text-center shadow-sm"
            >
              <span className="block font-sans text-xs font-bold tracking-wider text-burgundy">
                CANJEADO
              </span>
              {redeemedDateLabel && (
                <span className="block text-[10px] font-medium text-burgundy/80">
                  {redeemedDateLabel}
                </span>
              )}
            </motion.div>
          )}

          {/* Badge & Day Meta */}
          <div className={`flex flex-wrap items-center gap-x-2.5 gap-y-1.5 ${isRedeemed ? 'pr-28' : ''}`}>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-pine/10 px-3 py-1 text-xs font-medium text-pine">
              <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{voucher.badge}</span>
            </span>
            <span className="text-xs text-ink-subtle whitespace-nowrap">
              Día {dayContent.day} — {formatSpanishAdventDate(dayContent.day)}
            </span>
          </div>

          <h3 className={`mt-3 font-serif text-2xl font-medium leading-tight text-pine-dark sm:text-[1.75rem] ${isRedeemed ? 'pr-24 sm:pr-28' : ''}`}>
            {dayContent.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
            {voucher.detail}
          </p>

          <p className="mt-3 text-xs text-ink-subtle">
            Validez: {voucher.validity}
          </p>

          {compact && onOpenLetter && (
            <button
              type="button"
              onClick={() => onOpenLetter(dayContent)}
              className="mt-3 inline-flex text-xs font-medium text-burgundy underline decoration-burgundy/35 underline-offset-4 transition-colors duration-150 hover:text-burgundy-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine touch-manipulation cursor-pointer"
            >
              Leer dedicatoria completa
            </button>
          )}
        </div>

        {/* Perforation Seam with Semicircular Side Notches */}
        <div className="relative flex items-center" aria-hidden="true">
          <span className="-ml-3 h-6 w-6 shrink-0 rounded-full border border-gold/40 bg-linen" />
          <div className="h-px flex-1 border-t border-dashed border-gold/55" />
          <span className="-mr-3 h-6 w-6 shrink-0 rounded-full border border-gold/40 bg-linen" />
        </div>

        {/* Ticket Stub: Actions */}
        <div className="relative flex flex-col gap-2.5 bg-linen/35 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
          <button
            type="button"
            onClick={() => onToggleRedeem(dayContent.day)}
            aria-pressed={isRedeemed}
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-[transform,background-color,color,border-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine touch-manipulation select-none cursor-pointer ${
              isRedeemed
                ? 'border border-burgundy/35 bg-paper text-burgundy hover:bg-burgundy/5'
                : 'bg-burgundy text-paper shadow-sm hover:bg-burgundy-dark'
            }`}
          >
            {isRedeemed ? (
              <>
                <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Desmarcar canje</span>
              </>
            ) : (
              <>
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Canjear vale</span>
              </>
            )}
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-pine/30 bg-pine px-4 py-2.5 text-sm font-medium text-paper transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] hover:bg-pine-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine touch-manipulation select-none"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Reclamar por WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
