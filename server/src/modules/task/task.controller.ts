import { Request, Response } from "express";
import taskService from "./task.service";

class TaskController {
  async createTask(req: Request, res: Response) {
    try {
      const task = await taskService.createTask(req.body);

      return res.status(201).json({
        success: true,
        message: "Task created successfully.",
        data: task,
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message:
          error instanceof Error ? error.message : "Something went wrong",
      });
    }
  }

  async getAllTasks(req: Request, res: Response) {
    try {
      const tasks = await taskService.getAllTasks();

      return res.status(200).json({
        success: true,
        data: tasks,
      });
    } catch {
      return res.status(500).json({
        success: false,
        message: "Internal Server Error",
      });
    }
  }

  async getTaskById(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      const task = await taskService.getTaskById(id);

      if (!task) {
        return res.status(404).json({
          success: false,
          message: "Task not found.",
        });
      }

      return res.status(200).json({
        success: true,
        data: task,
      });
    } catch {
      return res.status(500).json({
        success: false,
        message: "Internal Server Error",
      });
    }
  }

  async updateTask(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      const task = await taskService.updateTask(id, req.body);

      return res.status(200).json({
        success: true,
        message: "Task updated successfully.",
        data: task,
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message:
          error instanceof Error ? error.message : "Something went wrong",
      });
    }
  }

  async deleteTask(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      await taskService.deleteTask(id);

      return res.status(200).json({
        success: true,
        message: "Task deleted successfully.",
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message:
          error instanceof Error ? error.message : "Something went wrong",
      });
    }
  }
}

export default new TaskController();