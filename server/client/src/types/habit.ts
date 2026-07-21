export interface Habit {
  id: number;
  title: string;
  description: string | null;

  completed: boolean;
  streak: number;

  lastCompletedDate: string | null;
  lastCompletedTime: string | null;

  createdAt: string;
  updatedAt: string;
}

export interface HabitResponse {
  success: boolean;
  data: Habit[];
}