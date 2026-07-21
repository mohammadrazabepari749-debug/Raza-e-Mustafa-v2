import api from "./api";
import type { HabitResponse } from "../types/habit";

export const getHabits = async (): Promise<HabitResponse> => {
  const response = await api.get("/habits");
  return response.data;
};

export const createHabit = async (data: {
  title: string;
  description?: string;
  category: string;
}) => {
  const response = await api.post("/habits", data);
  return response.data;
};

export const completeHabit = async (id: number) => {
  const response = await api.post(`/habits/${id}/check-in`);
  return response.data;
};

export const deleteHabit = async (id: number) => {
  const response = await api.delete(`/habits/${id}`);
  return response.data;
};

export const getCurrentStreak = async (id: number) => {
  const response = await api.get(`/habits/${id}/streak`);
  return response.data;
};

export const getLongestStreak = async (id: number) => {
  const response = await api.get(`/habits/${id}/longest-streak`);
  return response.data;
};

export const getMonthlyStats = async (id: number) => {
  const response = await api.get(`/habits/${id}/monthly-stats`);
  return response.data;
};

export const getHabitCalendar = async (id: number) => {
  const response = await api.get(`/habits/${id}/calendar`);
  return response.data;
};