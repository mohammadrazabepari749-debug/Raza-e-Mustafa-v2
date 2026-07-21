import api from "./api";
import type { NamazResponse } from "../types/namaz";

export const getTodayNamaz = async (): Promise<NamazResponse> => {
  const response = await api.get("/namaz/today");
  return response.data;
};

export const completePrayer = async (
  prayer: "fajr" | "dhuhr" | "asr" | "maghrib" | "isha"
) => {
  const response = await api.put(`/namaz/today/${prayer}`);
  return response.data;
};