export interface Namaz {
  id: number;
  date: string;
  fajr: boolean;
  dhuhr: boolean;
  asr: boolean;
  maghrib: boolean;
  isha: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface NamazResponse {
  success: boolean;
  data: Namaz;
}