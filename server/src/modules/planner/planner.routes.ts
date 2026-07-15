import { Router } from "express";
import plannerController from "./planner.controller";

const router = Router();

// CRUD
router.post("/", plannerController.createPlanner);
router.get("/", plannerController.getAllPlanners);

router.get("/today", plannerController.getTodayPlans);
router.get("/tomorrow", plannerController.getTomorrowPlans);

router.get("/:id", plannerController.getPlannerById);
router.put("/:id", plannerController.updatePlanner);
router.delete("/:id", plannerController.deletePlanner);

export default router;