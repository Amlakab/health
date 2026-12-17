import { Router } from "express";
import * as financialController from "../controllers/financial.controller";

const router = Router();

router.get("/fees", financialController.listFees);
router.post("/fees", financialController.createFee);
router.get("/fees/:id", financialController.getFee);
router.put("/fees/:id", financialController.updateFee);
router.delete("/fees/:id", financialController.deleteFee);

router.get("/payment", financialController.listPayments);
router.get("/payment/:pid", financialController.getPatientPaymentDetail);
router.post("/payment", financialController.createPaymentLine);
router.post("/payment/:id/approve", financialController.approvePayment);

router.get("/pos-users", financialController.listPosUsers);
router.post("/pos-users", financialController.createPosUser);
router.put("/pos-users/:id", financialController.updatePosUser);

router.get("/correlated-fee", financialController.listCorrelatedFees);
router.post("/correlated-fee", financialController.createCorrelatedFee);

router.get("/time-based-pricing", financialController.listTimeBasedPricing);
router.post("/time-based-pricing", financialController.createTimeBasedPricing);
router.put("/time-based-pricing/:id", financialController.updateTimeBasedPricing);

router.get("/deposit", financialController.listDeposits);
router.post("/deposit", financialController.createDeposit);
router.get("/deposit/:pid/history", financialController.getDepositHistory);
router.get("/deposit/:pid/detail", financialController.getPatientDepositDetail);

router.get("/deposit-setting", financialController.listDepositSettings);
router.post("/deposit-setting", financialController.createDepositSetting);
router.put("/deposit-setting/:id", financialController.updateDepositSetting);

router.get("/medical-checkup-package", financialController.listMedicalCheckupPackages);
router.post("/medical-checkup-package", financialController.createMedicalCheckupPackage);

router.get("/credit-package", financialController.listCreditPackages);
router.post("/credit-package", financialController.createCreditPackage);

router.get("/discount-request", financialController.listDiscountRequests);
router.post("/discount-request", financialController.createDiscountRequest);
router.post("/discount-request/:id/respond", financialController.respondDiscountRequest);

export default router;