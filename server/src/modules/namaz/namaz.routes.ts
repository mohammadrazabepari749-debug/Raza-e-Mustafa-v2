import { Router } from "express";
import namazController from "./namaz.controller";

const router = Router();

router.post("/today", namazController.createTodayNamaz);
router.get("/today", namazController.getTodayNamaz);

router.put("/today/:prayer", namazController.markPrayer);

router.get("/statistics", namazController.getStatistics);
router.get("/streak", namazController.getStreak);

export default router;