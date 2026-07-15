import { Request, Response } from "express";
import namazService from "./namaz.service";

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
      const prayer = req.params.prayer as
        | "fajr"
        | "dhuhr"
        | "asr"
        | "maghrib"
        | "isha";

      const namaz = await namazService.markPrayer(prayer);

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
}

export default new NamazController();