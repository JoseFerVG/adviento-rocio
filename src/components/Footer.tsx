import { useRef, useState } from 'react';
import type { CalendarConfig } from '../types/calendar';

interface FooterProps {
  config: CalendarConfig;
  previewMode: boolean;
  onTogglePreview: () => void;
}

const TAPS_REQUIRED = 5;
const TAP_WINDOW_MS = 3500;

export function Footer({ config, previewMode, onTogglePreview }: FooterProps) {
  const tapCountRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const [tapHint, setTapHint] = useState<string | null>(null);

  const handleSignatureTap = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    tapCountRef.current += 1;
    const remaining = TAPS_REQUIRED - tapCountRef.current;

    if (remaining <= 0) {
      tapCountRef.current = 0;
      setTapHint(null);
      onTogglePreview();
      return;
    }

    if (tapCountRef.current >= 3) {
      setTapHint(
        remaining === 1
          ? 'Un toque más para cambiar el modo vista previa'
          : `${remaining} toques más para cambiar el modo vista previa`
      );
    }

    timerRef.current = window.setTimeout(() => {
      tapCountRef.current = 0;
      setTapHint(null);
    }, TAP_WINDOW_MS);
  };

  return (
    <footer className="pb-safe mt-14 border-t border-gold/20">
      <div className="mx-auto max-w-5xl px-4 py-10 text-center sm:px-6">
        <button
          type="button"
          onClick={handleSignatureTap}
          className="group inline-flex flex-col items-center gap-1 rounded-xl px-4 py-2 transition-[transform,opacity] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine touch-manipulation select-none cursor-pointer"
          aria-label={`Dedicatoria para ${config.recipientName}. Pulsa cinco veces para alternar el modo vista previa.`}
        >
          <span className="font-serif text-lg text-pine">
            Hecho con cariño para {config.recipientName}
          </span>
          <span className="text-xs text-ink-subtle">
            {config.senderName} — Diciembre {config.year}
          </span>
        </button>

        {tapHint && (
          <p className="mt-2 text-xs text-burgundy" role="status" aria-live="polite">
            {tapHint}
          </p>
        )}

        {previewMode && !tapHint && (
          <p className="mt-2 text-xs text-ink-subtle">
            Modo vista previa activo
          </p>
        )}
      </div>
    </footer>
  );
}
