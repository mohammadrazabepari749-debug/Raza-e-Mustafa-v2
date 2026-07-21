import api from "./api";
import type { PlannerResponse } from "../types/planner";

export const getPlannerTasks = async (): Promise<PlannerResponse> => {
  const response = await api.get("/planner");
  return response.data;
};

export const createPlannerTask = async (data: {
  title: string;
  description?: string;
  date: string;
}) => {
  const response = await api.post("/planner", data);
  return response.data;
};

export const completePlannerTask = async (id: number) => {
  const response = await api.patch(`/planner/${id}/complete`);
  return response.data;
};

export const deletePlannerTask = async (id: number) => {
  const response = await api.delete(`/planner/${id}`);
  return response.data;
};