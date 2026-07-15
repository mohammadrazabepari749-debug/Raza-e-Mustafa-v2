import { Request, Response } from "express";
import dashboardService from "./dashboard.service";

class DashboardController {
  async getDashboard(req: Request, res: Response) {
    try {
      const dashboard = await dashboardService.getDashboard();

      return res.status(200).json({
        success: true,
        data: dashboard,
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

export default new DashboardController();