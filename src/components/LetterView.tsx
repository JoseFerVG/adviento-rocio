import { useEffect, useState } from 'react';
import type { DayContent } from '../types/calendar';

interface LetterViewProps {
  dayContent: DayContent;
  senderName: string;
}

export function LetterView({ dayContent, senderName }: LetterViewProps) {
  const [imgFailed, setImgFailed] = useState(false);

  // Reset image error state whenever the displayed day changes
  useEffect(() => {
    setImgFailed(false);
  }, [dayContent.day, dayContent.photo?.src]);

  const paragraphs = dayContent.message
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="space-y-6">
      {/* Postal / Polaroid Frame */}
      {dayContent.photo && (
        <figure className="mx-auto max-w-md rounded-sm border border-gold/30 bg-paper p-2.5 pb-6 shadow-paper sm:p-3 sm:pb-7 sm:-rotate-[0.45deg]">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-linen-deep">
            {!imgFailed ? (
              <img
                src={
                  /^https?:\/\//i.test(dayContent.photo.src)
                    ? dayContent.photo.src
                    : `${import.meta.env.BASE_URL}${dayContent.photo.src.replace(/^\//, '')}`
                }
                alt={dayContent.photo.caption}
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              /* Graceful vintage illustrated winter postcard placeholder */
              <div className="flex h-full w-full flex-col items-center justify-center bg-linen px-6 text-center">
                <div className="relative flex h-full w-full flex-col items-center justify-center border border-dashed border-gold/45 p-4">
                  {/* Minimal botanical winter sprig SVG */}
                  <svg
                    width="56"
                    height="56"
                    viewBox="0 0 64 64"
                    fill="none"
                    aria-hidden="true"
                    className="mb-3 text-pine/65"
                  >
                    <path
                      d="M32 54V12"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M32 42C24 40 19 34 17 28"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M32 42C40 40 45 34 47 28"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M32 30C26 28 22 23 21 18"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M32 30C38 28 42 23 43 18"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                    <circle cx="24" cy="35" r="2.2" fill="#7D2330" opacity="0.8" />
                    <circle cx="40" cy="35" r="2.2" fill="#7D2330" opacity="0.8" />
                    <circle cx="32" cy="11" r="2.2" fill="#B89352" />
                  </svg>
                  <p className="font-serif text-lg italic text-pine">
                    Postal reservada para nuestra foto
                  </p>
                  <p className="mt-1 text-xs text-ink-subtle">
                    Recuerdo del día {dayContent.day}
                  </p>
                </div>
              </div>
            )}
          </div>

          <figcaption className="mt-3.5 flex items-baseline justify-between gap-3 px-1">
            <span className="font-serif text-base italic leading-snug text-ink-muted">
              {dayContent.photo.caption}
            </span>
            {dayContent.photo.date && (
              <span className="shrink-0 text-xs text-ink-subtle">
                {dayContent.photo.date}
              </span>
            )}
          </figcaption>
        </figure>
      )}

      {/* Editorial Letter Body */}
      <div className="space-y-4 text-[1.02rem] leading-[1.78] text-ink">
        {paragraphs.map((paragraph, index) => (
          <p key={index} className="whitespace-pre-line">
            {paragraph}
          </p>
        ))}
      </div>

      {/* Handwritten-feel Sign-off */}
      <div className="flex items-center justify-end gap-3 border-t border-gold/20 pt-4">
        <span className="h-px w-8 bg-gold/40" aria-hidden="true" />
        <p className="font-serif text-xl italic text-pine">
          {senderName}
        </p>
      </div>
    </div>
  );
}
