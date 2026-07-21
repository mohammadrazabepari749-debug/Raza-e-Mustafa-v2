import { Request, Response } from "express";
import plannerService from "./planner.service";

class PlannerController {
  async createPlanner(req: Request, res: Response) {
    try {
      const planner = await plannerService.createPlanner({
        ...req.body,
        date: new Date(req.body.date),
      });

      return res.status(201).json({
        success: true,
        message: "Planner created successfully.",
        data: planner,
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message:
          error instanceof Error ? error.message : "Something went wrong",
      });
    }
  }

  async getAllPlanners(req: Request, res: Response) {
    try {
      const planners = await plannerService.getAllPlanners();

      return res.status(200).json({
        success: true,
        data: planners,
      });
    } catch {
      return res.status(500).json({
        success: false,
        message: "Internal Server Error",
      });
    }
  }

  async getPlannerById(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      const planner = await plannerService.getPlannerById(id);

      if (!planner) {
        return res.status(404).json({
          success: false,
          message: "Planner not found.",
        });
      }

      return res.status(200).json({
        success: true,
        data: planner,
      });
    } catch {
      return res.status(500).json({
        success: false,
        message: "Internal Server Error",
      });
    }
  }

  async updatePlanner(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      const planner = await plannerService.updatePlanner(id, {
        ...req.body,
        ...(req.body.date && { date: new Date(req.body.date) }),
      });

      return res.status(200).json({
        success: true,
        message: "Planner updated successfully.",
        data: planner,
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message:
          error instanceof Error ? error.message : "Something went wrong",
      });
    }
  }

  async completePlanner(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      const planner = await plannerService.completePlanner(id);

      return res.status(200).json({
        success: true,
        message: "Planner completed successfully.",
        data: planner,
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message:
          error instanceof Error ? error.message : "Something went wrong",
      });
    }
  }

  async deletePlanner(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      await plannerService.deletePlanner(id);

      return res.status(200).json({
        success: true,
        message: "Planner deleted successfully.",
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message:
          error instanceof Error ? error.message : "Something went wrong",
      });
    }
  }

  async getTodayPlans(req: Request, res: Response) {
    try {
      const plans = await plannerService.getTodayPlans();

      return res.status(200).json({
        success: true,
        data: plans,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message:
          error instanceof Error ? error.message : "Internal Server Error",
      });
    }
  }

  async getTomorrowPlans(req: Request, res: Response) {
    try {
      const plans = await plannerService.getTomorrowPlans();

      return res.status(200).json({
        success: true,
        data: plans,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message:
          error instanceof Error ? error.message : "Internal Server Error",
      });
    }
  }

  async getOverduePlans(req: Request, res: Response) {
    try {
      const plans = await plannerService.getOverduePlans();

      return res.status(200).json({
        success: true,
        data: plans,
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

export default new PlannerController();