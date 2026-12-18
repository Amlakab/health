import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/rbac.middleware.js";
import * as financialController from "../controllers/financial.controller.js";

const router = Router();

/* ================= FEES ================= */

router.get("/fees", authenticate, financialController.listFees);
router.post(
  "/fees",
  authenticate,
  requireRole("ADMIN", "FINANCE"),
  financialController.createFee
);
router.get("/fees/:id", authenticate, financialController.getFee);
router.put(
  "/fees/:id",
  authenticate,
  requireRole("ADMIN", "FINANCE"),
  financialController.updateFee
);
router.delete(
  "/fees/:id",
  authenticate,
  requireRole("ADMIN"),
  financialController.deleteFee
);

/* ================= PAYMENT ================= */

router.get("/payment", authenticate, financialController.listPayments);
router.get(
  "/payment/:pid",
  authenticate,
  financialController.getPatientPaymentDetail
);
router.post(
  "/payment",
  authenticate,
  requireRole("ADMIN", "FINANCE", "CASHIER"),
  financialController.createPaymentLine
);
router.post(
  "/payment/:id/approve",
  authenticate,
  requireRole("ADMIN", "FINANCE"),
  financialController.approvePayment
);

/* ================= POS USERS ================= */

router.get("/pos-users", authenticate, financialController.listPosUsers);
router.post(
  "/pos-users",
  authenticate,
  requireRole("ADMIN"),
  financialController.createPosUser
);
router.put(
  "/pos-users/:id",
  authenticate,
  requireRole("ADMIN"),
  financialController.updatePosUser
);

/* ================= CORRELATED FEE ================= */

router.get(
  "/correlated-fee",
  authenticate,
  financialController.listCorrelatedFees
);
router.post(
  "/correlated-fee",
  authenticate,
  requireRole("ADMIN", "FINANCE"),
  financialController.createCorrelatedFee
);

/* ================= TIME BASED PRICING ================= */

router.get(
  "/time-based-pricing",
  authenticate,
  financialController.listTimeBasedPricing
);
router.post(
  "/time-based-pricing",
  authenticate,
  requireRole("ADMIN", "FINANCE"),
  financialController.createTimeBasedPricing
);
router.put(
  "/time-based-pricing/:id",
  authenticate,
  requireRole("ADMIN", "FINANCE"),
  financialController.updateTimeBasedPricing
);

/* ================= DEPOSIT ================= */

router.get("/deposit", authenticate, financialController.listDeposits);
router.post(
  "/deposit",
  authenticate,
  requireRole("ADMIN", "FINANCE", "CASHIER"),
  financialController.createDeposit
);
router.get(
  "/deposit/:pid/history",
  authenticate,
  financialController.getDepositHistory
);
router.get(
  "/deposit/:pid/detail",
  authenticate,
  financialController.getPatientDepositDetail
);

/* ================= DEPOSIT SETTING ================= */

router.get(
  "/deposit-setting",
  authenticate,
  financialController.listDepositSettings
);
router.post(
  "/deposit-setting",
  authenticate,
  requireRole("ADMIN"),
  financialController.createDepositSetting
);
router.put(
  "/deposit-setting/:id",
  authenticate,
  requireRole("ADMIN"),
  financialController.updateDepositSetting
);

/* ================= PACKAGES ================= */

router.get(
  "/medical-checkup-package",
  authenticate,
  financialController.listMedicalCheckupPackages
);
router.post(
  "/medical-checkup-package",
  authenticate,
  requireRole("ADMIN", "FINANCE"),
  financialController.createMedicalCheckupPackage
);

router.get(
  "/credit-package",
  authenticate,
  financialController.listCreditPackages
);
router.post(
  "/credit-package",
  authenticate,
  requireRole("ADMIN", "FINANCE"),
  financialController.createCreditPackage
);

/* ================= DISCOUNT REQUEST ================= */

router.get(
  "/discount-request",
  authenticate,
  financialController.listDiscountRequests
);
router.post(
  "/discount-request",
  authenticate,
  requireRole("ADMIN", "FINANCE", "CASHIER"),
  financialController.createDiscountRequest
);
router.post(
  "/discount-request/:id/respond",
  authenticate,
  requireRole("ADMIN", "FINANCE"),
  financialController.respondDiscountRequest
);

export default router;