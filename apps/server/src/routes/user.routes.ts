import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/rbac.middleware.js";
import * as userController from "../controllers/user.controller.js";

const router = Router();

router.get("/", authenticate, requireRole("ADMIN"), userController.listUsers);
router.post("/", authenticate, requireRole("ADMIN"), userController.createUser);
router.get("/:id", authenticate, requireRole("ADMIN"), userController.getUser);

router.get("/groups", authenticate, requireRole("ADMIN"), userController.listGroups);
router.post("/groups", authenticate, requireRole("ADMIN"), userController.createGroup);
router.get("/groups/:id", authenticate, requireRole("ADMIN"), userController.getGroup);

export default router;