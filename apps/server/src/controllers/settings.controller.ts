import { Request, Response, NextFunction } from "express";
import * as settingsService from "../services/settings.service.js";
import { sendSuccess } from "../utils/apiResponse.js";

export async function get(_req: Request, res: Response, next: NextFunction) {
  try {
    const settings = await settingsService.get();
    sendSuccess(res, settings);
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction) {
  try {
    const settings = await settingsService.update(req.body);
    sendSuccess(res, settings);
  } catch (err) {
    next(err);
  }
}
// ... (Keep your existing get() and update() functions at the top)

// ==========================================
// 🔥 NEW: SERVICE CHARGE LIST
// ==========================================
export async function listServiceCharges(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await settingsService.getServiceCharges();
    sendSuccess(res, data);
  } catch (err) { next(err); }
}

export async function createServiceCharge(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await settingsService.createServiceCharge(req.body);
    sendSuccess(res, data, 201);
  } catch (err) { next(err); }
}

export async function deleteServiceCharge(req: Request, res: Response, next: NextFunction) {
  try {
    await settingsService.deleteServiceCharge(req.params.id as string);
    sendSuccess(res, { message: "Deleted" });
  } catch (err) { next(err); }
}

// ==========================================
// 🔥 NEW: LAB TESTS
// ==========================================
export async function listLabTests(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await settingsService.getLabTests();
    sendSuccess(res, data);
  } catch (err) { next(err); }
}

export async function createLabTest(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await settingsService.createLabTest(req.body);
    sendSuccess(res, data, 201);
  } catch (err) { next(err); }
}

export async function deleteLabTest(req: Request, res: Response, next: NextFunction) {
  try {
    await settingsService.deleteLabTest(req.params.id as string);
    sendSuccess(res, { message: "Deleted" });
  } catch (err) { next(err); }
}
// LAB RESULT TEMPLATES
export async function listLabResultTemplates(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await settingsService.getLabResultTemplates();
    sendSuccess(res, data);
  } catch (err) { next(err); }
}

export async function createLabResultTemplate(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await settingsService.createLabResultTemplate(req.body);
    sendSuccess(res, data, 201);
  } catch (err) { next(err); }
}

export async function deleteLabResultTemplate(req: Request, res: Response, next: NextFunction) {
  try {
    await settingsService.deleteLabResultTemplate(req.params.id as string);
    sendSuccess(res, { message: "Deleted" });
  } catch (err) { next(err); }
}

// MAPPING TABLE
export async function listMappings(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await settingsService.getMappings();
    sendSuccess(res, data);
  } catch (err) { next(err); }
}

export async function createMapping(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await settingsService.createMapping(req.body);
    sendSuccess(res, data, 201);
  } catch (err) { next(err); }
}

export async function deleteMapping(req: Request, res: Response, next: NextFunction) {
  try {
    await settingsService.deleteMapping(req.params.id as string);
    sendSuccess(res, { message: "Deleted" });
  } catch (err) { next(err); }
}
// Generic response handler
const handleGet = (serviceFn: any) => async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await serviceFn();
    sendSuccess(res, data);
  } catch (err) { next(err); }
};

const handleCreate = (serviceFn: any) => async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await serviceFn(req.body);
    sendSuccess(res, data, 201);
  } catch (err) { next(err); }
};

const handleDelete = (serviceFn: any) => async (req: Request, res: Response, next: NextFunction) => {
  try {
    await serviceFn(req.params.id as string);
    sendSuccess(res, { message: "Deleted" });
  } catch (err) { next(err); }
};

export const listBoardMembers = handleGet(settingsService.getBoardMembers);
export const createBoardMember = handleCreate(settingsService.createBoardMember);
export const deleteBoardMember = handleDelete(settingsService.deleteBoardMember);

export const listRooms = handleGet(settingsService.getRooms);
export const createRoom = handleCreate(settingsService.createRoom);
export const deleteRoom = handleDelete(settingsService.deleteRoom);

export const listMachines = handleGet(settingsService.getMachines);
export const createMachine = handleCreate(settingsService.createMachine);
export const deleteMachine = handleDelete(settingsService.deleteMachine);

export const listMeals = handleGet(settingsService.getMeals);
export const createMeal = handleCreate(settingsService.createMeal);
export const deleteMeal = handleDelete(settingsService.deleteMeal);

export const listDialysisMachines = handleGet(settingsService.getDialysisMachines);
export const createDialysisMachine = handleCreate(settingsService.createDialysisMachine);
export const deleteDialysisMachine = handleDelete(settingsService.deleteDialysisMachine);
export const listOtherServices = handleGet(settingsService.getOtherServices);
export const createOtherService = handleCreate(settingsService.createOtherService);
export const deleteOtherService = handleDelete(settingsService.deleteOtherService);

export const listAllergies = handleGet(settingsService.getAllergies);
export const createAllergy = handleCreate(settingsService.createAllergy);
export const deleteAllergy = handleDelete(settingsService.deleteAllergy);

export const listMeasuringUnits = handleGet(settingsService.getMeasuringUnits);
export const createMeasuringUnit = handleCreate(settingsService.createMeasuringUnit);
export const deleteMeasuringUnit = handleDelete(settingsService.deleteMeasuringUnit);

export const listBanks = handleGet(settingsService.getBanks);
export const createBank = handleCreate(settingsService.createBank);
export const deleteBank = handleDelete(settingsService.deleteBank);

export const listPosMachines = handleGet(settingsService.getPosMachines);
export const createPosMachine = handleCreate(settingsService.createPosMachine);
export const deletePosMachine = handleDelete(settingsService.deletePosMachine);
// Procedure Types
export const listProcedureTypes = handleGet(settingsService.getProcedureTypes);
export const createProcedureType = handleCreate(settingsService.createProcedureType);
export const deleteProcedureType = handleDelete(settingsService.deleteProcedureType);

// Procedures
export const listProcedures = handleGet(settingsService.getProcedures);
export const createProcedure = handleCreate(settingsService.createProcedure);
export const deleteProcedure = handleDelete(settingsService.deleteProcedure);

export async function getProcedure(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await settingsService.getProcedureById(req.params.id as string);
    sendSuccess(res, data);
  } catch (err) { next(err); }
}

// Procedure Templates
export async function createProcedureTemplate(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await settingsService.createProcedureTemplate({ ...req.body, procedureId: req.params.id as string });
    sendSuccess(res, data, 201);
  } catch (err) { next(err); }
}

export async function deleteProcedureTemplate(req: Request, res: Response, next: NextFunction) {
  try {
    await settingsService.deleteProcedureTemplate(req.params.templateId as string);
    sendSuccess(res, { message: "Deleted" });
  } catch (err) { next(err); }
}
export const listVaccines = handleGet(settingsService.getVaccines);
export const createVaccine = handleCreate(settingsService.createVaccine);
export const deleteVaccine = handleDelete(settingsService.deleteVaccine);

export const listPhysicalExamOptions = handleGet(settingsService.getPhysicalExamOptions);
export const createPhysicalExamOption = handleCreate(settingsService.createPhysicalExamOption);
export const deletePhysicalExamOption = handleDelete(settingsService.deletePhysicalExamOption);

export const listSuppliers = handleGet(settingsService.getSuppliers);
export const createSupplier = handleCreate(settingsService.createSupplier);
export const deleteSupplier = handleDelete(settingsService.deleteSupplier);
// Wards
export const listWards = handleGet(settingsService.getWards);
export const createWard = handleCreate(settingsService.createWard);
export const deleteWard = handleDelete(settingsService.deleteWard);

export async function getWard(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await settingsService.getWardById(req.params.id as string);
    sendSuccess(res, data);
  } catch (err) { next(err); }
}

// Bedrooms
export async function createBedroom(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await settingsService.createBedroom(req.params.wardId as string, req.body);
    sendSuccess(res, data, 201);
  } catch (err) { next(err); }
}

export const deleteBedroom = handleDelete(settingsService.deleteBedroom);

// Beds
export async function createBed(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await settingsService.createBed(req.params.bedroomId as string, req.body);
    sendSuccess(res, data, 201);
  } catch (err) { next(err); }
}
export const listMarkupPrices = handleGet(settingsService.getMarkupPrices);
export const createMarkupPrice = handleCreate(settingsService.createMarkupPrice);
export const deleteMarkupPrice = handleDelete(settingsService.deleteMarkupPrice);

export const listDepositOptions = handleGet(settingsService.getDepositOptions);
export const createDepositOption = handleCreate(settingsService.createDepositOption);
export const deleteDepositOption = handleDelete(settingsService.deleteDepositOption);

export const listEvents = handleGet(settingsService.getEvents);
export const createEvent = handleCreate(settingsService.createEvent);
export const deleteEvent = handleDelete(settingsService.deleteEvent);

export const listChiefComplaints = handleGet(settingsService.getChiefComplaints);
export const createChiefComplaint = handleCreate(settingsService.createChiefComplaint);
export const deleteChiefComplaint = handleDelete(settingsService.deleteChiefComplaint);

export const listRiskFactors = handleGet(settingsService.getRiskFactors);
export const createRiskFactor = handleCreate(settingsService.createRiskFactor);
export const deleteRiskFactor = handleDelete(settingsService.deleteRiskFactor);

export const listPlaneOfCares = handleGet(settingsService.getPlaneOfCares);
export const createPlaneOfCare = handleCreate(settingsService.createPlaneOfCare);
export const deletePlaneOfCare = handleDelete(settingsService.deletePlaneOfCare);

export const listHolidays = handleGet(settingsService.getHolidays);
export const createHoliday = handleCreate(settingsService.createHoliday);
export const deleteHoliday = handleDelete(settingsService.deleteHoliday);

export const listServiceTemplates = handleGet(settingsService.getServiceTemplates);
export const createServiceTemplate = handleCreate(settingsService.createServiceTemplate);
export const deleteServiceTemplate = handleDelete(settingsService.deleteServiceTemplate);



export const deleteBed = handleDelete(settingsService.deleteBed);
 