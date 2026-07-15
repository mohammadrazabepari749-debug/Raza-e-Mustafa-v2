import { Request, Response } from "express";
import habitService from "./habit.service";

class HabitController {
  async createHabit(req: Request, res: Response) {
    try {
      const habit = await habitService.createHabit(req.body);

      return res.status(201).json({
        success: true,
        message: "Habit created successfully.",
        data: habit,
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message:
          error instanceof Error ? error.message : "Something went wrong",
      });
    }
  }

  async getAllHabits(req: Request, res: Response) {
    try {
      const habits = await habitService.getAllHabits();

      return res.status(200).json({
        success: true,
        data: habits,
      });
    } catch {
      return res.status(500).json({
        success: false,
        message: "Internal Server Error",
      });
    }
  }

  async getHabitById(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      const habit = await habitService.getHabitById(id);

      if (!habit) {
        return res.status(404).json({
          success: false,
          message: "Habit not found.",
        });
      }

      return res.status(200).json({
        success: true,
        data: habit,
      });
    } catch {
      return res.status(500).json({
        success: false,
        message: "Internal Server Error",
      });
    }
  }

  async updateHabit(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      const habit = await habitService.updateHabit(id, req.body);

      return res.status(200).json({
        success: true,
        message: "Habit updated successfully.",
        data: habit,
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message:
          error instanceof Error ? error.message : "Something went wrong",
      });
    }
  }

  async deleteHabit(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      await habitService.deleteHabit(id);

      return res.status(200).json({
        success: true,
        message: "Habit deleted successfully.",
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message:
          error instanceof Error ? error.message : "Something went wrong",
      });
    }
  }

  async checkInHabit(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      const log = await habitService.checkInHabit(id);

      return res.status(201).json({
        success: true,
        message: "Habit checked in successfully.",
        data: log,
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message:
          error instanceof Error ? error.message : "Something went wrong",
      });
    }
  }

  async getCurrentStreak(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      const streak = await habitService.getCurrentStreak(id);

      return res.status(200).json({
        success: true,
        data: streak,
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message:
          error instanceof Error ? error.message : "Something went wrong",
      });
    }
  }

  async getLongestStreak(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      const streak = await habitService.getLongestStreak(id);

      return res.status(200).json({
        success: true,
        data: streak,
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message:
          error instanceof Error ? error.message : "Something went wrong",
      });
    }
  }

  async getMonthlyStats(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      const stats = await habitService.getMonthlyStats(id);

      return res.status(200).json({
        success: true,
        data: stats,
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message:
          error instanceof Error ? error.message : "Something went wrong",
      });
    }
  }

  async getCalendar(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      const calendar = await habitService.getCalendar(id);

      return res.status(200).json({
        success: true,
        data: calendar,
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

export default new HabitController();