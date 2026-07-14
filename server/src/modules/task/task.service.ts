import taskRepository from "./task.repository";

class TaskService {
  async createTask(data: {
    title: string;
    description?: string;
  }) {
    if (!data.title.trim()) {
      throw new Error("Task title is required.");
    }

    return taskRepository.create(data);
  }

  async getAllTasks() {
    return taskRepository.findAll();
  }

  async getTaskById(id: number) {
    return taskRepository.findById(id);
  }

  async updateTask(
    id: number,
    data: {
      title?: string;
      description?: string;
      completed?: boolean;
    }
  ) {
    return taskRepository.update(id, data);
  }

  async deleteTask(id: number) {
    return taskRepository.delete(id);
  }
}

export default new TaskService();