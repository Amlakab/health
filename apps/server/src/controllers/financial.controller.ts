import type { Request, Response, NextFunction } from "express";
import * as financialService from "../services/financial.service.js";
import { sendSuccess, sendPaginated } from "../utils/apiResponse.js";

/* ================= FEES ================= */

export async function listFees(req: Request, res: Response, next: NextFunction) {
  try {
    const fees = await financialService.getFees({
      search: req.query.search as string,
      feeType: req.query.feeType as string,
    });
    sendSuccess(res, fees);
  } catch (err) {
    next(err);
  }
}

export async function getFee(req: Request, res: Response, next: NextFunction) {
  try {
    const fee = await financialService.getFeeById(req.params.id as string);
    sendSuccess(res, fee);
  } catch (err) {
    next(err);
  }
}

export async function createFee(req: Request, res: Response, next: NextFunction) {
  try {
    const fee = await financialService.createFee(req.body);
    sendSuccess(res, fee, 201);
  } catch (err) {
    next(err);
  }
}

export async function updateFee(req: Request, res: Response, next: NextFunction) {
  try {
    const fee = await financialService.updateFee(req.params.id as string, req.body);
    sendSuccess(res, fee);
  } catch (err) {
    next(err);
  }
}

export async function deleteFee(req: Request, res: Response, next: NextFunction) {
  try {
    await financialService.deleteFee(req.params.id as string);
    sendSuccess(res, { deleted: true });
  } catch (err) {
    next(err);
  }
}

/* ================= PAYMENT ================= */

export async function listPayments(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await financialService.getPaymentsTable({
      patientName: req.query.patientName as string,
      date: req.query.date as string,
      feeType: req.query.feeType as string,
      page: req.query.page ? Number(req.query.page) : 1,
      limit: req.query.limit ? Number(req.query.limit) : 10,
    });
    sendPaginated(res, result.data, result.total, result.page, result.limit);
  } catch (err) {
    next(err);
  }
}

export async function getPatientPaymentDetail(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const detail = await financialService.getPatientPaymentDetail(
      req.params.pid as string,
      {
        status: req.query.status as string,
        date: req.query.date as string,
        feeType: req.query.feeType as string,
      }
    );
    sendSuccess(res, detail);
  } catch (err) {
    next(err);
  }
}

export async function createPaymentLine(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const line = await financialService.createPaymentLine({
      ...req.body,
      // If your JWT payload uses `id` instead of `userId`, change to req.user!.id
      cashierId: req.user!.userId,
    });
    sendSuccess(res, line, 201);
  } catch (err) {
    next(err);
  }
}

export async function approvePayment(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const line = await financialService.approvePayment(
      req.params.id as string,
      req.user!.userId, // change to req.user!.id if JWT has `id`
      req.body
    );
    sendSuccess(res, line);
  } catch (err) {
    next(err);
  }
}

/* ================= POS USERS ================= */

export async function listPosUsers(req: Request, res: Response, next: NextFunction) {
  try {
    const rows = await financialService.getPosUsers();
    sendSuccess(res, rows);
  } catch (err) {
    next(err);
  }
}

export async function createPosUser(req: Request, res: Response, next: NextFunction) {
  try {
    const row = await financialService.createPosUser(req.body);
    sendSuccess(res, row, 201);
  } catch (err) {
    next(err);
  }
}

export async function updatePosUser(req: Request, res: Response, next: NextFunction) {
  try {
    const row = await financialService.updatePosUser(
      req.params.id as string,
      req.body
    );
    sendSuccess(res, row);
  } catch (err) {
    next(err);
  }
}

/* ================= CORRELATED FEE ================= */

export async function listCorrelatedFees(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const rows = await financialService.getCorrelatedFees({
      feeType: req.query.feeType as string,
      subFeeType: req.query.subFeeType as string,
    });
    sendSuccess(res, rows);
  } catch (err) {
    next(err);
  }
}

export async function createCorrelatedFee(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const row = await financialService.createCorrelatedFee(req.body);
    sendSuccess(res, row, 201);
  } catch (err) {
    next(err);
  }
}

/* ================= TIME BASED PRICING ================= */

export async function listTimeBasedPricing(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const rows = await financialService.getTimeBasedPricing();
    sendSuccess(res, rows);
  } catch (err) {
    next(err);
  }
}

export async function createTimeBasedPricing(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const row = await financialService.createTimeBasedPricing(req.body);
    sendSuccess(res, row, 201);
  } catch (err) {
    next(err);
  }
}

export async function updateTimeBasedPricing(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const row = await financialService.updateTimeBasedPricing(
      req.params.id as string,
      req.body
    );
    sendSuccess(res, row);
  } catch (err) {
    next(err);
  }
}

/* ================= DEPOSIT ================= */

export async function listDeposits(req: Request, res: Response, next: NextFunction) {
  try {
    const rows = await financialService.getDeposits({
      status: req.query.status as string,
      approvalStatus: req.query.approvalStatus as string,
    });
    sendSuccess(res, rows);
  } catch (err) {
    next(err);
  }
}

export async function createDeposit(req: Request, res: Response, next: NextFunction) {
  try {
    const row = await financialService.createDeposit({
      ...req.body,
      createdById: req.user!.userId, // change to req.user!.id if JWT has `id`
    });
    sendSuccess(res, row, 201);
  } catch (err) {
    next(err);
  }
}

export async function getDepositHistory(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const rows = await financialService.getDepositHistory(
      req.params.pid as string,
      {
        fromDate: req.query.fromDate as string,
        toDate: req.query.toDate as string,
      }
    );
    sendSuccess(res, rows);
  } catch (err) {
    next(err);
  }
}

export async function getPatientDepositDetail(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const detail = await financialService.getPatientDepositDetail(
      req.params.pid as string,
      {
        orderedDate: req.query.orderedDate as string,
        feeType: req.query.feeType as string,
        groupBy: req.query.groupBy as string,
      }
    );
    sendSuccess(res, detail);
  } catch (err) {
    next(err);
  }
}

/* ================= DEPOSIT SETTING ================= */

export async function listDepositSettings(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const rows = await financialService.getDepositSettings();
    sendSuccess(res, rows);
  } catch (err) {
    next(err);
  }
}

export async function createDepositSetting(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const row = await financialService.createDepositSetting(req.body);
    sendSuccess(res, row, 201);
  } catch (err) {
    next(err);
  }
}

export async function updateDepositSetting(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const row = await financialService.updateDepositSetting(
      req.params.id as string,
      req.body
    );
    sendSuccess(res, row);
  } catch (err) {
    next(err);
  }
}

/* ================= PACKAGES ================= */

export async function listMedicalCheckupPackages(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const rows = await financialService.getMedicalCheckupPackages();
    sendSuccess(res, rows);
  } catch (err) {
    next(err);
  }
}

export async function createMedicalCheckupPackage(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const row = await financialService.createMedicalCheckupPackage(req.body);
    sendSuccess(res, row, 201);
  } catch (err) {
    next(err);
  }
}

export async function listCreditPackages(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const rows = await financialService.getCreditPackages();
    sendSuccess(res, rows);
  } catch (err) {
    next(err);
  }
}

export async function createCreditPackage(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const row = await financialService.createCreditPackage(req.body);
    sendSuccess(res, row, 201);
  } catch (err) {
    next(err);
  }
}

/* ================= DISCOUNT REQUEST ================= */

export async function listDiscountRequests(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const rows = await financialService.getDiscountRequests({
      status: req.query.status as string,
      fromDate: req.query.fromDate as string,
      toDate: req.query.toDate as string,
    });
    sendSuccess(res, rows);
  } catch (err) {
    next(err);
  }
}

export async function createDiscountRequest(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const row = await financialService.createDiscountRequest({
      ...req.body,
      requestedById: req.user!.userId, // change to req.user!.id if JWT has `id`
    });
    sendSuccess(res, row, 201);
  } catch (err) {
    next(err);
  }
}

export async function respondDiscountRequest(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const row = await financialService.respondDiscountRequest(
      req.params.id as string,
      req.user!.userId, // change to req.user!.id if JWT has `id`
      req.body
    );
    sendSuccess(res, row);
  } catch (err) {
    next(err);
  }
}