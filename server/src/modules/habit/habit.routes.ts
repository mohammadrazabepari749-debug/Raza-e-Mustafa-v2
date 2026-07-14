import { Router } from "express";
import habitController from "./habit.controller";

const router = Router();

router.post("/", habitController.createHabit);
router.get("/", habitController.getAllHabits);
router.get("/:id", habitController.getHabitById);
router.put("/:id", habitController.updateHabit);
router.delete("/:id", habitController.deleteHabit);

// Check-in route
router.post("/:id/check-in", habitController.checkInHabit);

export default router;