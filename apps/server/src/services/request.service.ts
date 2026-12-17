import { prisma } from "../config/db.js";

// 🔥 SURGERY APPOINTMENTS
export async function getSurgeryAppointments() {
  return prisma.surgeryAppointment.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function createSurgeryAppointment(data: {
  patientId: string;
  surgeryRoomId?: string;
  surgeryDate: string;
  surgeonId?: string;
  plannedProcedure: string;
  diagnosis?: string;
}) {
  return prisma.surgeryAppointment.create({
    data: {
      ...data,
      surgeryDate: new Date(data.surgeryDate),
    },
  });
}

// 🔥 OUTSIDE ORDERS
export async function getOutsideOrders() {
  return prisma.outsideOrder.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function createOutsideOrder(data: {
  patientId: string;
  telephone: string;
  dateOfBirth?: string;
  gender: string;
  orderType: string;
  fileId?: string;
  fileUrl?: string;
}) {
  return prisma.outsideOrder.create({
    data: {
      ...data,
      dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : undefined,
    },
  });
}

// 🔥 MEAL SERVICE
export async function getMealOrders() {
  return prisma.mealService.findMany({
    orderBy: { orderedAt: "desc" },
  });
}

export async function createMealOrder(data: {
  patientId: string;
  mealId: string;
  quantity: number;
  orderedById: string;
}) {
  return prisma.mealService.create({ data });
}

// 🔥 AMBULANCE SERVICE
export async function getAmbulanceRequests() {
  return prisma.ambulanceService.findMany({
    orderBy: { orderedAt: "desc" },
  });
}

export async function createAmbulanceRequest(data: {
  patientId?: string;
  doctorId?: string;
  gender?: string;
  telephone?: string;
  distance: number;
  address?: string;
  orderedById: string;
}) {
  return prisma.ambulanceService.create({ data });
}