import api from "./api";
import type { QuranResponse } from "../types/quran";

export const getTodayQuran = async (): Promise<QuranResponse> => {
  const response = await api.get("/quran/today");
  return response.data;
};

export const updateTodayQuran = async (data: {
  pagesRead: number;
  juz: number;
  completed: boolean;
}): Promise<QuranResponse> => {
  const response = await api.put("/quran/today", data);
  return response.data;
};