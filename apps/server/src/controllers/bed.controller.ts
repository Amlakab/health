import type { Request, Response, NextFunction } from "express";
import * as bedService from "../services/bed.service.js";
import { sendSuccess } from "../utils/apiResponse.js";

export async function listAssignments(req: Request, res: Response, next: NextFunction) {
  try {
    const rows = await bedService.listAssignments({
      search: req.query.search as string | undefined,
      status: req.query.status as string | undefined,
    });
    sendSuccess(res, rows);
  } catch (err) {
    next(err);
  }
}

export async function createAdmission(req: Request, res: Response, next: NextFunction) {
  try {
    const row = await bedService.createAdmission(req.body);
    sendSuccess(res, row, 201);
  } catch (err) {
    next(err);
  }
}

export async function listDischargeOrders(req: Request, res: Response, next: NextFunction) {
  try {
    const rows = await bedService.listDischargeOrders({
      search: req.query.search as string | undefined,
      status: req.query.status as string | undefined,
    });
    sendSuccess(res, rows);
  } catch (err) {
    next(err);
  }
}

export async function orderDischarge(req: Request, res: Response, next: NextFunction) {
  try {
    const row = await bedService.orderDischarge(req.params.id as string, req.body);
    sendSuccess(res, row);
  } catch (err) {
    next(err);
  }
}

export async function approveDischarge(req: Request, res: Response, next: NextFunction) {
  try {
    const row = await bedService.approveDischarge(req.params.id as string);
    sendSuccess(res, row);
  } catch (err) {
    next(err);
  }
}

export async function getBedStatus(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await bedService.getBedStatus();
    sendSuccess(res, data);
  } catch (err) {
    next(err);
  }
}