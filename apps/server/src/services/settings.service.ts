import { prisma } from "../config/db.js";
import { getCached, setCached, cacheKeys } from "../config/redis.js";
import type { UpdateSettingsInput } from "@healvista/shared";

const SETTINGS_CACHE_KEY = cacheKeys.settings;
const SETTINGS_ID = "singleton";

// ==========================================
// HOSPITAL SETTINGS (Original)
// ==========================================
export async function get() {
  const cached = await getCached<unknown>(SETTINGS_CACHE_KEY);
  if (cached) return cached;

  const settings = await prisma.hospitalSettings.findUnique({
    where: { id: SETTINGS_ID },
  });
  if (!settings) {
    return prisma.hospitalSettings.create({
      data: { id: SETTINGS_ID, name: "HealVista Hospital" },
    });
  }

  await setCached(SETTINGS_CACHE_KEY, settings, 300);
  return settings;
}

export async function update(input: UpdateSettingsInput) {
  const settings = await prisma.hospitalSettings.upsert({
    where: { id: SETTINGS_ID },
    create: { id: SETTINGS_ID, ...input } as any,
    update: input,
  });
  await setCached(SETTINGS_CACHE_KEY, settings, 300);
  return settings;
}

// ==========================================
// GENERIC CRUD HELPERS
// ==========================================
export async function getItems(model: any) {
  return model.findMany({ orderBy: { createdAt: "desc" } });
}

export async function createItem(model: any, data: any) {
  return model.create({ data });
}

export async function deleteItem(model: any, id: string) {
  return model.delete({ where: { id } });
}

// ==========================================
// SERVICE CHARGE LIST
// ==========================================
export async function getServiceCharges() {
  return prisma.serviceChargeList.findMany({
    where: { deletedAt: null },
    orderBy: { createdAt: "desc" },
  });
}

export async function createServiceCharge(data: { name: string; description?: string }) {
  return prisma.serviceChargeList.create({ data });
}

export async function deleteServiceCharge(id: string) {
  const item = await prisma.serviceChargeList.findUnique({ where: { id } });
  if (!item) throw new Error("Service charge not found");
  return prisma.serviceChargeList.update({
    where: { id },
    data: { deletedAt: new Date() },
  });
}

// ==========================================
// LAB TESTS
// ==========================================
export async function getLabTests() {
  return prisma.labTest.findMany({
    where: { deletedAt: null },
    orderBy: { createdAt: "desc" },
  });
}

export async function createLabTest(data: { 
  name: string; 
  abbr?: string; 
  price?: number; 
  order?: number;
  code?: string;
  category?: string;
  sampleType?: string;
}) {
  return prisma.labTest.create({ data: { ...data, price: data.price ?? 0 } });
}

export async function deleteLabTest(id: string) {
  const item = await prisma.labTest.findUnique({ where: { id } });
  if (!item) throw new Error("Lab test not found");
  return prisma.labTest.update({
    where: { id },
    data: { deletedAt: new Date() },
  });
}

// ==========================================
// LAB RESULT TEMPLATES
// ==========================================
export async function getLabResultTemplates() {
  return prisma.labResultTemplate.findMany({
    where: { deletedAt: null },
    include: { labTest: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });
}

export async function createLabResultTemplate(data: {
  labTestId: string;
  result: string;
  description?: string;
  sex?: string;
  minAge?: number;
  maxAge?: number;
}) {
  return prisma.labResultTemplate.create({ data });
}

export async function deleteLabResultTemplate(id: string) {
  return prisma.labResultTemplate.update({
    where: { id },
    data: { deletedAt: new Date() },
  });
}

// ==========================================
// MAPPING TABLE
// ==========================================
export async function getMappings() {
  return prisma.mappingTable.findMany({
    where: { deletedAt: null },
    orderBy: { createdAt: "desc" },
  });
}

export async function createMapping(data: {
  senderTable: string;
  senderColumn: string;
  receiverColumn: string;
  receiverTable: string;
  setting: string;
}) {
  return prisma.mappingTable.create({ data });
}

export async function deleteMapping(id: string) {
  return prisma.mappingTable.update({
    where: { id },
    data: { deletedAt: new Date() },
  });
}

// ==========================================
// BOARD MEMBERS
// ==========================================
export const getBoardMembers = () => getItems(prisma.boardMember);
export const createBoardMember = (data: any) => createItem(prisma.boardMember, data);
export const deleteBoardMember = (id: string) => deleteItem(prisma.boardMember, id);

// ==========================================
// ROOMS
// ==========================================
export const getRooms = () => getItems(prisma.room);
export const createRoom = (data: any) => createItem(prisma.room, data);
export const deleteRoom = (id: string) => deleteItem(prisma.room, id);

// ==========================================
// MACHINES
// ==========================================
export const getMachines = () => getItems(prisma.machine);
export const createMachine = (data: any) => createItem(prisma.machine, data);
export const deleteMachine = (id: string) => deleteItem(prisma.machine, id);

// ==========================================
// MEALS
// ==========================================
export const getMeals = () => getItems(prisma.meal);
export const createMeal = (data: any) => createItem(prisma.meal, data);
export const deleteMeal = (id: string) => deleteItem(prisma.meal, id);

// ==========================================
// DIALYSIS MACHINES
// ==========================================
export const getDialysisMachines = () => getItems(prisma.dialysisMachine);
export const createDialysisMachine = (data: any) => createItem(prisma.dialysisMachine, data);
export const deleteDialysisMachine = (id: string) => deleteItem(prisma.dialysisMachine, id);

// ==========================================
// OTHER SERVICES
// ==========================================
export const getOtherServices = () => getItems(prisma.otherService);
export const createOtherService = (data: any) => createItem(prisma.otherService, data);
export const deleteOtherService = (id: string) => deleteItem(prisma.otherService, id);

// ==========================================
// ALLERGIES
// ==========================================
export const getAllergies = () => getItems(prisma.allergy);
export const createAllergy = (data: any) => createItem(prisma.allergy, data);
export const deleteAllergy = (id: string) => deleteItem(prisma.allergy, id);

// ==========================================
// MEASURING UNITS
// ==========================================
export const getMeasuringUnits = () => getItems(prisma.measuringUnit);
export const createMeasuringUnit = (data: any) => createItem(prisma.measuringUnit, data);
export const deleteMeasuringUnit = (id: string) => deleteItem(prisma.measuringUnit, id);

// ==========================================
// BANKS
// ==========================================
export const getBanks = () => getItems(prisma.bank);
export const createBank = (data: any) => createItem(prisma.bank, data);
export const deleteBank = (id: string) => deleteItem(prisma.bank, id);

// ==========================================
// POS MACHINES
// ==========================================
export const getPosMachines = () => getItems(prisma.posMachine);
export const createPosMachine = (data: any) => createItem(prisma.posMachine, data);
export const deletePosMachine = (id: string) => deleteItem(prisma.posMachine, id);

// ==========================================
// PROCEDURE TYPES
// ==========================================
export const getProcedureTypes = () => getItems(prisma.procedureType);
export const createProcedureType = (data: any) => createItem(prisma.procedureType, data);
export const deleteProcedureType = (id: string) => deleteItem(prisma.procedureType, id);

// ==========================================
// PROCEDURES
// ==========================================
export const getProcedures = () => getItems(prisma.procedure);
export const createProcedure = (data: any) => createItem(prisma.procedure, data);
export const deleteProcedure = (id: string) => deleteItem(prisma.procedure, id);
export const getProcedureById = (id: string) => prisma.procedure.findUnique({ where: { id }, include: { templates: true } });

// ==========================================
// PROCEDURE TEMPLATES
// ==========================================
export async function createProcedureTemplate(data: { procedureId: string; name: string; templateType: string; content?: string }) {
  return prisma.procedureTemplate.create({ data });
}

export async function deleteProcedureTemplate(id: string) {
  return prisma.procedureTemplate.delete({ where: { id } });
}

// ==========================================
// VACCINES
// ==========================================
export const getVaccines = () => getItems(prisma.vaccine);
export const createVaccine = (data: any) => createItem(prisma.vaccine, data);
export const deleteVaccine = (id: string) => deleteItem(prisma.vaccine, id);

// ==========================================
// PHYSICAL EXAM OPTIONS
// ==========================================
export const getPhysicalExamOptions = () => getItems(prisma.physicalExaminationOption);
export const createPhysicalExamOption = (data: any) => createItem(prisma.physicalExaminationOption, data);
export const deletePhysicalExamOption = (id: string) => deleteItem(prisma.physicalExaminationOption, id);

// ==========================================
// SUPPLIERS
// ==========================================
export const getSuppliers = () => getItems(prisma.supplier);
export const createSupplier = (data: any) => createItem(prisma.supplier, data);
export const deleteSupplier = (id: string) => deleteItem(prisma.supplier, id);

// ==========================================
// WARDS & BEDROOMS & BEDS
// ==========================================
export const getWards = () => getItems(prisma.ward);
export const createWard = (data: any) => createItem(prisma.ward, data);
export const deleteWard = (id: string) => deleteItem(prisma.ward, id);

export async function getWardById(id: string) {
  return prisma.ward.findUnique({
    where: { id },
    include: {
      bedrooms: {
        include: { beds: true },
        orderBy: { createdAt: "desc" },
      },
    },
  });
}

export async function createBedroom(wardId: string, data: any) {
  return prisma.bedroom.create({ data: { ...data, wardId } });
}

export const deleteBedroom = (id: string) => deleteItem(prisma.bedroom, id);

export async function createBed(bedroomId: string, data: any) {
  return prisma.bed.create({ data: { ...data, bedroomId } });
}

export const deleteBed = (id: string) => deleteItem(prisma.bed, id);

// ==========================================
// MARKUP PRICES
// ==========================================
export const getMarkupPrices = () => getItems(prisma.markupPrice);
export const createMarkupPrice = (data: any) => createItem(prisma.markupPrice, data);
export const deleteMarkupPrice = (id: string) => deleteItem(prisma.markupPrice, id);

// ==========================================
// PRICE MANAGEMENT
// ==========================================
export const getPriceManagements = () => getItems(prisma.priceManagement);
export const createPriceManagement = (data: any) => createItem(prisma.priceManagement, data);
export const deletePriceManagement = (id: string) => deleteItem(prisma.priceManagement, id);

// ==========================================
// DEPOSIT OPTIONS
// ==========================================
export const getDepositOptions = () => getItems(prisma.depositOption);
export const createDepositOption = (data: any) => createItem(prisma.depositOption, data);
export const deleteDepositOption = (id: string) => deleteItem(prisma.depositOption, id);

// ==========================================
// EVENTS
// ==========================================
export const getEvents = () => getItems(prisma.event);
export const createEvent = (data: any) => createItem(prisma.event, data);
export const deleteEvent = (id: string) => deleteItem(prisma.event, id);

// ==========================================
// CHIEF COMPLAINTS
// ==========================================
export const getChiefComplaints = () => getItems(prisma.chiefComplaint);
export const createChiefComplaint = (data: any) => createItem(prisma.chiefComplaint, data);
export const deleteChiefComplaint = (id: string) => deleteItem(prisma.chiefComplaint, id);

// ==========================================
// RISK FACTORS
// ==========================================
export const getRiskFactors = () => getItems(prisma.riskFactor);
export const createRiskFactor = (data: any) => createItem(prisma.riskFactor, data);
export const deleteRiskFactor = (id: string) => deleteItem(prisma.riskFactor, id);

// ==========================================
// OUTSOURCING COMPANIES
// ==========================================
export const getOutsourcingCompanies = () => getItems(prisma.outsourcingCompany);
export const createOutsourcingCompany = (data: any) => createItem(prisma.outsourcingCompany, data);
export const deleteOutsourcingCompany = (id: string) => deleteItem(prisma.outsourcingCompany, id);

// ==========================================
// PLANE OF CARE
// ==========================================
export const getPlaneOfCares = () => getItems(prisma.planeOfCare);
export const createPlaneOfCare = (data: any) => createItem(prisma.planeOfCare, data);
export const deletePlaneOfCare = (id: string) => deleteItem(prisma.planeOfCare, id);

// ==========================================
// HOLIDAYS
// ==========================================
export const getHolidays = () => getItems(prisma.holiday);
export const createHoliday = (data: any) => createItem(prisma.holiday, data);
export const deleteHoliday = (id: string) => deleteItem(prisma.holiday, id);

// ==========================================
// SERVICE TEMPLATES
// ==========================================
export const getServiceTemplates = () => getItems(prisma.serviceTemplateManager);
export const createServiceTemplate = (data: any) => createItem(prisma.serviceTemplateManager, data);
export const deleteServiceTemplate = (id: string) => deleteItem(prisma.serviceTemplateManager, id);