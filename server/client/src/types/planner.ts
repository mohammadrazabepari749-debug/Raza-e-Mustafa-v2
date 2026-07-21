export interface PlannerTask {
  id: number;
  title: string;
  description: string | null;
  date: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PlannerResponse {
  success: boolean;
  data: PlannerTask[];
}