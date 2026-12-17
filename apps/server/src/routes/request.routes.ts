import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/rbac.middleware.js";
import * as requestController from "../controllers/request.controller.js";

const router = Router();

// 🔥 SURGERY APPOINTMENTS
router.get("/surgery-appointments", authenticate, requireRole("ADMIN"), requestController.listSurgeryAppointments);
router.post("/surgery-appointments", authenticate, requireRole("ADMIN"), requestController.createSurgeryAppointment);

// 🔥 OUTSIDE ORDERS
router.get("/outside-orders", authenticate, requireRole("ADMIN"), requestController.listOutsideOrders);
router.post("/outside-orders", authenticate, requireRole("ADMIN"), requestController.createOutsideOrder);

// 🔥 MEAL SERVICE
router.get("/meal-orders", authenticate, requireRole("ADMIN"), requestController.listMealOrders);
router.post("/meal-orders", authenticate, requireRole("ADMIN"), requestController.createMealOrder);

// 🔥 AMBULANCE SERVICE
router.get("/ambulance-requests", authenticate, requireRole("ADMIN"), requestController.listAmbulanceRequests);
router.post("/ambulance-requests", authenticate, requireRole("ADMIN"), requestController.createAmbulanceRequest);

export default router;