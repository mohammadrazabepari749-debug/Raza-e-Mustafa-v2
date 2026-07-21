import { Request, Response } from "express";
import quranService from "./quran.service";

class QuranController {
  async createTodayQuran(req: Request, res: Response) {
    try {
      const quran = await quranService.createTodayQuran();

      return res.status(201).json({
        success: true,
        message: "Today's Quran record is ready.",
        data: quran,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message:
          error instanceof Error ? error.message : "Internal Server Error",
      });
    }
  }

  async getTodayQuran(req: Request, res: Response) {
    try {
      const quran = await quranService.getTodayQuran();

      return res.status(200).json({
        success: true,
        data: quran,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message:
          error instanceof Error ? error.message : "Internal Server Error",
      });
    }
  }

  async updateTodayQuran(req: Request, res: Response) {
    try {
      const quran = await quranService.updateTodayQuran(req.body);

      return res.status(200).json({
        success: true,
        message: "Quran progress updated successfully.",
        data: quran,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message:
          error instanceof Error ? error.message : "Internal Server Error",
      });
    }
  }

  async getStatistics(req: Request, res: Response) {
    try {
      const statistics = await quranService.getStatistics();

      return res.status(200).json({
        success: true,
        data: statistics,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message:
          error instanceof Error ? error.message : "Internal Server Error",
      });
    }
  }

  async getStreak(req: Request, res: Response) {
    try {
      const streak = await quranService.getStreak();

      return res.status(200).json({
        success: true,
        data: streak,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message:
          error instanceof Error ? error.message : "Internal Server Error",
      });
    }
  }
}

export default new QuranController();