export interface DashboardResponse {
  success: boolean;
  data: {
    today: string;

    planner: {
      today: Array<{
        id: number;
        title: string;
        description: string | null;
        completed: boolean;
      }>;
    };

    habits: {
      active: number;
      completedToday: number;
    };

    namaz: {
      fajr: boolean;
      dhuhr: boolean;
      asr: boolean;
      maghrib: boolean;
      isha: boolean;
    };

    quran: {
      pagesRead: number;
      juz: number;
      completed: boolean;
    };

    statistics: {
      completionRate: number;
    };
  };
}