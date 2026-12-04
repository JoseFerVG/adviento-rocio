import { CalendarDays, Lock, Ticket } from 'lucide-react';
import type { DayContent } from '../types/calendar';
import type { RedeemedVouchersMap } from '../utils/storage';
import { VoucherCard } from './VoucherCard';

interface VoucherAlbumProps {
  allVoucherDays: DayContent[];
  openedDays: number[];
  redeemedVouchers: RedeemedVouchersMap;
  whatsappNumber: string;
  onToggleRedeem: (day: number) => void;
  onGoToCalendar: () => void;
  onOpenDay: (day: DayContent) => void;
}

export function VoucherAlbum({
  allVoucherDays,
  openedDays,
  redeemedVouchers,
  whatsappNumber,
  onToggleRedeem,
  onGoToCalendar,
  onOpenDay,
}: VoucherAlbumProps) {
  const openedVouchers = allVoucherDays.filter((d) => openedDays.includes(d.day));
  const remainingCount = Math.max(0, allVoucherDays.length - openedVouchers.length);
  const redeemedCount = openedVouchers.filter((d) => Boolean(redeemedVouchers[d.day])).length;

  return (
    <section aria-label="Álbum de vales" className="mx-auto max-w-5xl px-4 sm:px-6">
      {/* Album Summary Bar */}
      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-gold/30 bg-paper/90 px-5 py-4 shadow-paper sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-2xl font-medium text-pine-dark sm:text-3xl">
            Tu álbum de vales
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            {openedVouchers.length} de {allVoucherDays.length} descubiertos
            {redeemedCount > 0
              ? ` (${redeemedCount} ${redeemedCount === 1 ? 'canjeado' : 'canjeados'})`
              : ''}
          </p>
        </div>

        {remainingCount > 0 && (
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-gold/30 bg-linen/70 px-3.5 py-1.5 text-xs text-ink-muted sm:self-center">
            <Lock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>
              Quedan {remainingCount} {remainingCount === 1 ? 'vale' : 'vales'} por descubrir
            </span>
          </div>
        )}
      </div>

      {/* Empty State or Voucher Grid */}
      {openedVouchers.length === 0 ? (
        <div className="rounded-3xl border border-gold/30 paper-texture px-6 py-12 text-center shadow-paper">
          <div
            className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-pine/10 text-pine"
            aria-hidden="true"
          >
            <Ticket className="h-5 w-5" />
          </div>
          <h3 className="mt-4 font-serif text-2xl font-medium text-pine-dark">
            Aún no has guardado ningún vale
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
            Cada vez que abras un sobre que esconda un vale, aparecerá aquí guardado para que
            puedas canjearlo o reclamarlo por WhatsApp cuando te apetezca.
          </p>
          <button
            type="button"
            onClick={onGoToCalendar}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-pine px-5 py-2.5 text-sm font-medium text-paper transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] hover:bg-pine-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine touch-manipulation select-none cursor-pointer"
          >
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
            <span>Volver al calendario</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {openedVouchers.map((dayContent) => (
            <VoucherCard
              key={dayContent.day}
              dayContent={dayContent}
              whatsappNumber={whatsappNumber}
              redeemedAt={redeemedVouchers[dayContent.day]}
              onToggleRedeem={onToggleRedeem}
              compact
              onOpenLetter={onOpenDay}
            />
          ))}
        </div>
      )}
    </section>
  );
}
