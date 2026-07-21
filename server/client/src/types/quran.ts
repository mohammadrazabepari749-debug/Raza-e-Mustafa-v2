export interface Quran {
  id: number;
  date: string;
  pagesRead: number;
  juz: number;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface QuranResponse {
  success: boolean;
  data: Quran;
}