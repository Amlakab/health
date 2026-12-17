import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/rbac.middleware.js";
import * as settingsController from "../controllers/settings.controller.js";

const router = Router();

router.get("/", authenticate, settingsController.get);
router.put("/", authenticate, requireRole("ADMIN"), settingsController.update);
// Lab Result Templates
router.get("/lab-result-templates", authenticate, requireRole("ADMIN"), settingsController.listLabResultTemplates);
router.post("/lab-result-templates", authenticate, requireRole("ADMIN"), settingsController.createLabResultTemplate);
router.delete("/lab-result-templates/:id", authenticate, requireRole("ADMIN"), settingsController.deleteLabResultTemplate);

// Mapping Table
router.get("/mappings", authenticate, requireRole("ADMIN"), settingsController.listMappings);
router.post("/mappings", authenticate, requireRole("ADMIN"), settingsController.createMapping);
router.delete("/mappings/:id", authenticate, requireRole("ADMIN"), settingsController.deleteMapping);
// Board Members
router.get("/board-members", authenticate, requireRole("ADMIN"), settingsController.listBoardMembers);
router.post("/board-members", authenticate, requireRole("ADMIN"), settingsController.createBoardMember);
router.delete("/board-members/:id", authenticate, requireRole("ADMIN"), settingsController.deleteBoardMember);

// Rooms
router.get("/rooms", authenticate, requireRole("ADMIN"), settingsController.listRooms);
router.post("/rooms", authenticate, requireRole("ADMIN"), settingsController.createRoom);
router.delete("/rooms/:id", authenticate, requireRole("ADMIN"), settingsController.deleteRoom);

// Machines
router.get("/machines", authenticate, requireRole("ADMIN"), settingsController.listMachines);
router.post("/machines", authenticate, requireRole("ADMIN"), settingsController.createMachine);
router.delete("/machines/:id", authenticate, requireRole("ADMIN"), settingsController.deleteMachine);

// Meals
router.get("/meals", authenticate, requireRole("ADMIN"), settingsController.listMeals);
router.post("/meals", authenticate, requireRole("ADMIN"), settingsController.createMeal);
router.delete("/meals/:id", authenticate, requireRole("ADMIN"), settingsController.deleteMeal);

// Dialysis Machines
router.get("/dialysis-machines", authenticate, requireRole("ADMIN"), settingsController.listDialysisMachines);
router.post("/dialysis-machines", authenticate, requireRole("ADMIN"), settingsController.createDialysisMachine);
router.delete("/dialysis-machines/:id", authenticate, requireRole("ADMIN"), settingsController.deleteDialysisMachine);

// Other Services
router.get("/other-services", authenticate, requireRole("ADMIN"), settingsController.listOtherServices);
router.post("/other-services", authenticate, requireRole("ADMIN"), settingsController.createOtherService);
router.delete("/other-services/:id", authenticate, requireRole("ADMIN"), settingsController.deleteOtherService);

// Allergies
router.get("/allergies", authenticate, requireRole("ADMIN"), settingsController.listAllergies);
router.post("/allergies", authenticate, requireRole("ADMIN"), settingsController.createAllergy);
router.delete("/allergies/:id", authenticate, requireRole("ADMIN"), settingsController.deleteAllergy);

// Measuring Units
router.get("/measuring-units", authenticate, requireRole("ADMIN"), settingsController.listMeasuringUnits);
router.post("/measuring-units", authenticate, requireRole("ADMIN"), settingsController.createMeasuringUnit);
router.delete("/measuring-units/:id", authenticate, requireRole("ADMIN"), settingsController.deleteMeasuringUnit);

// Banks
router.get("/banks", authenticate, requireRole("ADMIN"), settingsController.listBanks);
router.post("/banks", authenticate, requireRole("ADMIN"), settingsController.createBank);
router.delete("/banks/:id", authenticate, requireRole("ADMIN"), settingsController.deleteBank);

// POS Machines
router.get("/pos-machines", authenticate, requireRole("ADMIN"), settingsController.listPosMachines);
router.post("/pos-machines", authenticate, requireRole("ADMIN"), settingsController.createPosMachine);
router.delete("/pos-machines/:id", authenticate, requireRole("ADMIN"), settingsController.deletePosMachine);
// Procedure Types
router.get("/procedure-types", authenticate, requireRole("ADMIN"), settingsController.listProcedureTypes);
router.post("/procedure-types", authenticate, requireRole("ADMIN"), settingsController.createProcedureType);
router.delete("/procedure-types/:id", authenticate, requireRole("ADMIN"), settingsController.deleteProcedureType);

// Procedures
router.get("/procedures", authenticate, requireRole("ADMIN"), settingsController.listProcedures);
router.post("/procedures", authenticate, requireRole("ADMIN"), settingsController.createProcedure);
router.get("/procedures/:id", authenticate, requireRole("ADMIN"), settingsController.getProcedure);
router.delete("/procedures/:id", authenticate, requireRole("ADMIN"), settingsController.deleteProcedure);

// Procedure Templates
router.post("/procedures/:id/templates", authenticate, requireRole("ADMIN"), settingsController.createProcedureTemplate);
router.delete("/procedures/:id/templates/:templateId", authenticate, requireRole("ADMIN"), settingsController.deleteProcedureTemplate);
 // Vaccines
router.get("/vaccines", authenticate, requireRole("ADMIN"), settingsController.listVaccines);
router.post("/vaccines", authenticate, requireRole("ADMIN"), settingsController.createVaccine);
router.delete("/vaccines/:id", authenticate, requireRole("ADMIN"), settingsController.deleteVaccine);

// Physical Examination Options
router.get("/physical-exam-options", authenticate, requireRole("ADMIN"), settingsController.listPhysicalExamOptions);
router.post("/physical-exam-options", authenticate, requireRole("ADMIN"), settingsController.createPhysicalExamOption);
router.delete("/physical-exam-options/:id", authenticate, requireRole("ADMIN"), settingsController.deletePhysicalExamOption);

// Suppliers
router.get("/suppliers", authenticate, requireRole("ADMIN"), settingsController.listSuppliers);
router.post("/suppliers", authenticate, requireRole("ADMIN"), settingsController.createSupplier);
router.delete("/suppliers/:id", authenticate, requireRole("ADMIN"), settingsController.deleteSupplier);
 
// Wards
router.get("/wards", authenticate, requireRole("ADMIN"), settingsController.listWards);
router.post("/wards", authenticate, requireRole("ADMIN"), settingsController.createWard);
router.get("/wards/:id", authenticate, requireRole("ADMIN"), settingsController.getWard);
router.delete("/wards/:id", authenticate, requireRole("ADMIN"), settingsController.deleteWard);

// Bedrooms & Beds
router.post("/wards/:wardId/bedrooms", authenticate, requireRole("ADMIN"), settingsController.createBedroom);
router.delete("/bedrooms/:id", authenticate, requireRole("ADMIN"), settingsController.deleteBedroom);

router.post("/bedrooms/:bedroomId/beds", authenticate, requireRole("ADMIN"), settingsController.createBed);
router.delete("/beds/:id", authenticate, requireRole("ADMIN"), settingsController.deleteBed);
 
// Markup Prices
router.get("/markup-prices", authenticate, requireRole("ADMIN"), settingsController.listMarkupPrices);
router.post("/markup-prices", authenticate, requireRole("ADMIN"), settingsController.createMarkupPrice);
router.delete("/markup-prices/:id", authenticate, requireRole("ADMIN"), settingsController.deleteMarkupPrice);

// Deposit Options
router.get("/deposit-options", authenticate, requireRole("ADMIN"), settingsController.listDepositOptions);
router.post("/deposit-options", authenticate, requireRole("ADMIN"), settingsController.createDepositOption);
router.delete("/deposit-options/:id", authenticate, requireRole("ADMIN"), settingsController.deleteDepositOption);

// Events
router.get("/events", authenticate, requireRole("ADMIN"), settingsController.listEvents);
router.post("/events", authenticate, requireRole("ADMIN"), settingsController.createEvent);
router.delete("/events/:id", authenticate, requireRole("ADMIN"), settingsController.deleteEvent);

// Chief Complaints
router.get("/chief-complaints", authenticate, requireRole("ADMIN"), settingsController.listChiefComplaints);
router.post("/chief-complaints", authenticate, requireRole("ADMIN"), settingsController.createChiefComplaint);
router.delete("/chief-complaints/:id", authenticate, requireRole("ADMIN"), settingsController.deleteChiefComplaint);

// Risk Factors
router.get("/risk-factors", authenticate, requireRole("ADMIN"), settingsController.listRiskFactors);
router.post("/risk-factors", authenticate, requireRole("ADMIN"), settingsController.createRiskFactor);
router.delete("/risk-factors/:id", authenticate, requireRole("ADMIN"), settingsController.deleteRiskFactor);

// Plane of Care
router.get("/plane-of-care", authenticate, requireRole("ADMIN"), settingsController.listPlaneOfCares);
router.post("/plane-of-care", authenticate, requireRole("ADMIN"), settingsController.createPlaneOfCare);
router.delete("/plane-of-care/:id", authenticate, requireRole("ADMIN"), settingsController.deletePlaneOfCare);

// Holidays
router.get("/holidays", authenticate, requireRole("ADMIN"), settingsController.listHolidays);
router.post("/holidays", authenticate, requireRole("ADMIN"), settingsController.createHoliday);
router.delete("/holidays/:id", authenticate, requireRole("ADMIN"), settingsController.deleteHoliday);

// Service Templates
router.get("/service-templates", authenticate, requireRole("ADMIN"), settingsController.listServiceTemplates);
router.post("/service-templates", authenticate, requireRole("ADMIN"), settingsController.createServiceTemplate);
router.delete("/service-templates/:id", authenticate, requireRole("ADMIN"), settingsController.deleteServiceTemplate);
 
export default router;
