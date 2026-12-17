import { Request, Response, NextFunction } from "express";
import * as requestService from "../services/request.service.js";
import { sendSuccess } from "../utils/apiResponse.js";

// 🔥 SURGERY APPOINTMENTS
export async function listSurgeryAppointments(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await requestService.getSurgeryAppointments();
    sendSuccess(res, data);
  } catch (err) { next(err); }
}

export async function createSurgeryAppointment(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await requestService.createSurgeryAppointment(req.body);
    sendSuccess(res, data, 201);
  } catch (err) { next(err); }
}

// 🔥 OUTSIDE ORDERS
export async function listOutsideOrders(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await requestService.getOutsideOrders();
    sendSuccess(res, data);
  } catch (err) { next(err); }
}

export async function createOutsideOrder(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await requestService.createOutsideOrder(req.body);
    sendSuccess(res, data, 201);
  } catch (err) { next(err); }
}

// 🔥 MEAL SERVICE
export async function listMealOrders(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await requestService.getMealOrders();
    sendSuccess(res, data);
  } catch (err) { next(err); }
}

export async function createMealOrder(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await requestService.createMealOrder({
      ...req.body,
      orderedById: req.user!.userId,
    });
    sendSuccess(res, data, 201);
  } catch (err) { next(err); }
}

// 🔥 AMBULANCE SERVICE
export async function listAmbulanceRequests(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await requestService.getAmbulanceRequests();
    sendSuccess(res, data);
  } catch (err) { next(err); }
}

export async function createAmbulanceRequest(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await requestService.createAmbulanceRequest({
      ...req.body,
      orderedById: req.user!.userId,
    });
    sendSuccess(res, data, 201);
  } catch (err) { next(err); }
}