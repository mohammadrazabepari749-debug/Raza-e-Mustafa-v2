import { Request, Response } from "express";
import namazService from "./namaz.service";
import { Prayer, PRAYERS } from "../../constants/prayers";

class NamazController {
  async createTodayNamaz(req: Request, res: Response) {
    try {
      const namaz = await namazService.createTodayNamaz();

      return res.status(201).json({
        success: true,
        message: "Today's Namaz record is ready.",
        data: namaz,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message:
          error instanceof Error ? error.message : "Internal Server Error",
      });
    }
  }

  async getTodayNamaz(req: Request, res: Response) {
    try {
      const namaz = await namazService.getTodayNamaz();

      return res.status(200).json({
        success: true,
        data: namaz,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message:
          error instanceof Error ? error.message : "Internal Server Error",
      });
    }
  }

  async markPrayer(req: Request, res: Response) {
    try {
      const prayer = (req.params.prayer ?? "") as string;

      if (!PRAYERS.includes(prayer as Prayer)) {
        return res.status(400).json({
          success: false,
          message: "Invalid prayer name.",
        });
      }

      const namaz = await namazService.markPrayer(prayer as Prayer);

      return res.status(200).json({
        success: true,
        message: `${prayer} marked successfully.`,
        data: namaz,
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
      const statistics = await namazService.getStatistics();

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
      const streak = await namazService.getStreak();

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

export default new NamazController();