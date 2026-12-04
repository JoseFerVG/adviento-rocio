import { CalendarDays, Eye, Ticket, X } from 'lucide-react';
import type { CalendarConfig } from '../types/calendar';
import type { CountdownParts } from '../utils/dates';

export type ActiveTab = 'calendar' | 'vouchers';

interface HeaderProps {
  config: CalendarConfig;
  openedCount: number;
  totalDays: number;
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  unlockedVoucherCount: number;
  totalVoucherCount: number;
  previewMode: boolean;
  onExitPreview: () => void;
  nextLocked: { day: number; countdown: CountdownParts } | null;
}

function padTwo(n: number): string {
  return String(n).padStart(2, '0');
}

function formatCountdownLine(countdown: CountdownParts): string {
  if (countdown.days > 0) {
    return `${countdown.days}d ${padTwo(countdown.hours)}h ${padTwo(countdown.minutes)}m ${padTwo(countdown.seconds)}s`;
  }
  return `${padTwo(countdown.hours)}:${padTwo(countdown.minutes)}:${padTwo(countdown.seconds)}`;
}

export function Header({
  config,
  openedCount,
  totalDays,
  activeTab,
  onTabChange,
  unlockedVoucherCount,
  totalVoucherCount,
  previewMode,
  onExitPreview,
  nextLocked,
}: HeaderProps) {
  const progressRatio = totalDays > 0 ? Math.min(1, openedCount / totalDays) : 0;

  return (
    <header className="pt-safe relative">
      {previewMode && (
        <div
          role="status"
          className="border-b border-gold/30 bg-pine text-paper"
        >
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2.5 text-sm sm:px-6">
            <div className="flex items-center gap-2 min-w-0">
              <Eye className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
              <span className="truncate text-paper/95">
                Modo vista previa activo — los 25 días están desbloqueados
              </span>
            </div>
            <button
              type="button"
              onClick={onExitPreview}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gold-light/40 bg-pine-soft/70 px-3 py-1 text-xs font-medium text-paper transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] hover:bg-pine-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light touch-manipulation select-none cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Salir</span>
            </button>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-5xl px-4 pt-8 pb-6 sm:px-6 sm:pt-12 sm:pb-8">
        {/* Editorial Title Block */}
        <div className="text-center">
          <div className="mx-auto mb-3 flex items-center justify-center gap-3 text-gold" aria-hidden="true">
            <span className="h-px w-8 bg-gold/45" />
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-gold">
              <path
                d="M8 1L9.6 6.4L15 8L9.6 9.6L8 15L6.4 9.6L1 8L6.4 6.4L8 1Z"
                fill="currentColor"
                opacity="0.85"
              />
            </svg>
            <span className="h-px w-8 bg-gold/45" />
          </div>

          <h1 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-pine sm:text-5xl md:text-6xl break-words min-w-0">
            Adviento para {config.recipientName}
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {config.introSubtitle}
          </p>
        </div>

        {/* Status & Countdown Strip */}
        <div className="mx-auto mt-7 max-w-2xl rounded-2xl border border-gold/25 bg-paper/90 px-4 py-3.5 shadow-paper sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {/* Progress */}
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2 text-sm">
                <span className="text-ink-muted">Progreso del calendario</span>
                <span className="font-medium tabular-nums text-pine">
                  {openedCount} de {totalDays} abiertos
                </span>
              </div>
              <div
                className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-linen-deep"
                role="progressbar"
                aria-valuenow={openedCount}
                aria-valuemin={0}
                aria-valuemax={totalDays}
                aria-label="Sobres abiertos"
              >
                <div
                  className="h-full w-full origin-left rounded-full bg-burgundy transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                  style={{ transform: `scaleX(${progressRatio})` }}
                />
              </div>
            </div>

            {/* Divider */}
            <div className="hidden h-9 w-px bg-gold/25 sm:block" aria-hidden="true" />

            {/* Live Countdown */}
            <div className="flex items-baseline justify-between gap-3 sm:flex-col sm:items-end sm:gap-0.5">
              {previewMode ? (
                <>
                  <span className="text-xs text-ink-subtle">Vista previa</span>
                  <span className="text-sm font-medium text-pine">
                    Todos los días disponibles
                  </span>
                </>
              ) : nextLocked ? (
                <>
                  <span className="text-xs text-ink-subtle">
                    Próximo sobre (día {nextLocked.day})
                  </span>
                  <span className="font-sans text-sm font-medium tabular-nums text-burgundy">
                    {formatCountdownLine(nextLocked.countdown)}
                  </span>
                </>
              ) : (
                <>
                  <span className="text-xs text-ink-subtle">Navidad {config.year}</span>
                  <span className="text-sm font-medium text-pine">
                    Los 25 sobres están abiertos
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Segmented Control Navigation */}
        <nav
          aria-label="Vistas del calendario"
          className="mx-auto mt-6 flex max-w-md justify-center"
        >
          <div
            role="tablist"
            className="flex w-full items-center rounded-full border border-gold/30 bg-linen-deep/75 p-1 shadow-[inset_0_1px_2px_rgba(36,30,26,0.06)]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'calendar'}
              onClick={() => onTabChange('calendar')}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2.5 text-[13px] font-medium transition-[transform,background-color,color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine touch-manipulation select-none cursor-pointer sm:gap-2 sm:px-4 sm:text-sm ${
                activeTab === 'calendar'
                  ? 'bg-paper text-pine shadow-paper'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Calendario</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'vouchers'}
              onClick={() => onTabChange('vouchers')}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2.5 text-[13px] font-medium transition-[transform,background-color,color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine touch-manipulation select-none cursor-pointer sm:gap-2 sm:px-4 sm:text-sm ${
                activeTab === 'vouchers'
                  ? 'bg-paper text-pine shadow-paper'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <Ticket className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Álbum de vales</span>
              <span
                className={`inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-xs tabular-nums ${
                  activeTab === 'vouchers'
                    ? 'bg-burgundy/12 text-burgundy'
                    : 'bg-paper/70 text-ink-muted'
                }`}
              >
                {unlockedVoucherCount}
                <span className="sr-only"> de {totalVoucherCount}</span>
              </span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
