import plannerRepository from "./planner.repository";

class PlannerService {
  async createPlanner(data: {
    title: string;
    description?: string;
    date: Date;
  }) {
    if (!data.title.trim()) {
      throw new Error("Planner title is required.");
    }

    return plannerRepository.create(data);
  }

  async getAllPlanners() {
    return plannerRepository.findAll();
  }

  async getPlannerById(id: number) {
    return plannerRepository.findById(id);
  }

  async updatePlanner(
    id: number,
    data: {
      title?: string;
      description?: string;
      date?: Date;
      completed?: boolean;
    }
  ) {
    const planner = await plannerRepository.findById(id);

    if (!planner) {
      throw new Error("Planner not found.");
    }

    return plannerRepository.update(id, data);
  }

  async completePlanner(id: number) {
    const planner = await plannerRepository.findById(id);

    if (!planner) {
      throw new Error("Planner not found.");
    }

    return plannerRepository.update(id, {
      completed: true,
    });
  }

  async deletePlanner(id: number) {
    const planner = await plannerRepository.findById(id);

    if (!planner) {
      throw new Error("Planner not found.");
    }

    return plannerRepository.delete(id);
  }

  async getTodayPlans() {
    const start = new Date();
    start.setHours(0, 0, 0, 0);

    const end = new Date();
    end.setHours(23, 59, 59, 999);

    return plannerRepository.getTodayPlans(start, end);
  }

  async getTomorrowPlans() {
    const start = new Date();
    start.setDate(start.getDate() + 1);
    start.setHours(0, 0, 0, 0);

    const end = new Date();
    end.setDate(end.getDate() + 1);
    end.setHours(23, 59, 59, 999);

    return plannerRepository.getTomorrowPlans(start, end);
  }

  async getOverduePlans() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return plannerRepository.getOverduePlans(today);
  }
}

export default new PlannerService();