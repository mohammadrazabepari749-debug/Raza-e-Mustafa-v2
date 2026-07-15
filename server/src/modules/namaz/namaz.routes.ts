import { Router } from "express";
import namazController from "./namaz.controller";

const router = Router();

router.post("/today", namazController.createTodayNamaz);
router.get("/today", namazController.getTodayNamaz);

// Mark any prayer
router.put("/today/:prayer", namazController.markPrayer);

export default router;