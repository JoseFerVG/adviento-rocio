export interface CalendarConfig {
  recipientName: string;
  senderName: string;
  whatsappNumber: string;
  year: number;
  introSubtitle: string;
}

export type SurpriseType = 'letter' | 'voucher' | 'song';

export interface DayPhoto {
  src: string;
  caption: string;
  date?: string;
}

export interface DayVoucher {
  badge: string;
  detail: string;
  validity: string;
  whatsappText: string;
}

export interface DaySong {
  title: string;
  artist: string;
  spotifyTrackId: string;
  youtubeUrl: string;
  note: string;
}

export interface DayContent {
  /** Advent day number from 1 to 25 (December 1–25). */
  day: number;
  title: string;
  teaser: string;
  type: SurpriseType;
  message: string;
  photo?: DayPhoto;
  voucher?: DayVoucher;
  song?: DaySong;
}
