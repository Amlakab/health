import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/rbac.middleware.js";
import * as bedController from "../controllers/bed.controller.js";

const router = Router();

router.get("/assignment", authenticate, bedController.listAssignments);
router.post("/admission", authenticate, requireRole("ADMIN", "DOCTOR", "NURSE"), bedController.createAdmission);

router.get("/discharge", authenticate, bedController.listDischargeOrders);
router.post("/discharge/:id/order", authenticate, requireRole("ADMIN", "DOCTOR"), bedController.orderDischarge);
router.post("/discharge/:id/approve", authenticate, requireRole("ADMIN", "DOCTOR", "NURSE"), bedController.approveDischarge);

router.get("/status", authenticate, bedController.getBedStatus);

export default router;