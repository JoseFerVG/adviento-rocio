import { ExternalLink, Music } from 'lucide-react';
import type { DayContent } from '../types/calendar';

interface SongViewProps {
  dayContent: DayContent;
  senderName: string;
}

export function SongView({ dayContent, senderName }: SongViewProps) {
  const song = dayContent.song;
  if (!song) return null;

  const spotifyEmbedUrl = `https://open.spotify.com/embed/track/${encodeURIComponent(
    song.spotifyTrackId
  )}?utm_source=generator`;

  return (
    <div className="space-y-6">
      {/* Song Sleeve Header */}
      <div className="flex items-center gap-4 rounded-2xl border border-gold/30 bg-linen/60 p-4">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-pine text-gold-light shadow-paper"
          aria-hidden="true"
        >
          <Music className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-serif text-2xl font-medium leading-tight text-pine-dark">
            {song.title}
          </h3>
          <p className="mt-0.5 text-sm text-ink-muted">{song.artist}</p>
        </div>
      </div>

      {/* Embedded Spotify Player */}
      <div className="overflow-hidden rounded-xl border border-gold/25 bg-linen-deep/50">
        <iframe
          title={`${song.title}, de ${song.artist}, en Spotify`}
          src={spotifyEmbedUrl}
          width="100%"
          height="152"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          className="block w-full"
        />
      </div>

      {/* Personal Note */}
      <div className="space-y-4">
        {dayContent.message && (
          <p className="text-[1.02rem] leading-[1.78] text-ink">
            {dayContent.message}
          </p>
        )}

        {song.note && song.note !== dayContent.message && (
          <blockquote className="border-l-2 border-gold pl-4 font-serif text-lg italic leading-relaxed text-pine">
            {song.note}
          </blockquote>
        )}
      </div>

      {/* YouTube Fallback + Sign-off */}
      <div className="flex flex-col gap-3 border-t border-gold/20 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <a
          href={song.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-gold/45 bg-paper px-4 py-2.5 text-sm font-medium text-pine transition-[transform,background-color,border-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] hover:border-gold hover:bg-linen/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine touch-manipulation select-none"
        >
          <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Abrir en YouTube</span>
        </a>

        <p className="text-right font-serif text-xl italic text-pine">
          {senderName}
        </p>
      </div>
    </div>
  );
}
