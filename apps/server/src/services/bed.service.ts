import { prisma } from "../config/db.js";
import { AppError } from "../utils/AppError.js";
import type { Prisma } from "@prisma/client";

/* ================= BED ASSIGNMENTS ================= */

export async function listAssignments(params: {
  search?: string;
  status?: string;
}) {
  const where: Prisma.AdmissionWhereInput = {
    status: (params.status as any) || "ADMITTED",
  };

  if (params.search) {
    where.OR = [
      { patient: { fullName: { contains: params.search, mode: "insensitive" } } },
      { patient: { mrn: { contains: params.search, mode: "insensitive" } } },
    ];
  }

  return prisma.admission.findMany({
    where,
    orderBy: { admissionDate: "desc" },
    include: {
      patient: { select: { fullName: true, mrn: true } },
      admittingPhysician: { select: { fullName: true } },
      ward: { select: { name: true } },
      bed: { include: { bedroom: { select: { name: true } } } },
    },
  });
}

export async function createAdmission(data: {
  patientId: string;
  admittingPhysicianId: string;
  wardId: string;
  bedId: string;
  diagnosis?: string;
  reason?: string;
  urgency?: string;
  patientCondition?: string;
  admissionType?: string;
  expectedDischarge?: string;
}) {
  if (!data.patientId || !data.wardId || !data.bedId) {
    throw new AppError("patientId, wardId and bedId are required", 400);
  }

  const bed = await prisma.bed.findUnique({ where: { id: data.bedId } });
  if (!bed) throw new AppError("Bed not found", 404);
  if (bed.status !== "FREE") throw new AppError("Bed is not free", 400);

  return prisma.$transaction(async (tx) => {
    const admission = await tx.admission.create({
      data: {
        patientId: data.patientId,
        admittingPhysicianId: data.admittingPhysicianId,
        wardId: data.wardId,
        bedId: data.bedId,
        diagnosis: data.diagnosis,
        reason: data.reason,
        urgency: data.urgency,
        patientCondition: data.patientCondition,
        admissionType: data.admissionType,
        expectedDischarge: data.expectedDischarge
          ? new Date(data.expectedDischarge)
          : null,
        status: "ADMITTED",
      },
    });

    await tx.bed.update({
      where: { id: data.bedId },
      data: { status: "TAKEN" },
    });

    return admission;
  });
}

/* ================= DISCHARGE ORDERS ================= */

export async function listDischargeOrders(params: {
  search?: string;
  status?: string;
}) {
  const where: Prisma.AdmissionWhereInput = {
    status: (params.status as any) || "DISCHARGE_ORDERED",
  };

  if (params.search) {
    where.OR = [
      { patient: { fullName: { contains: params.search, mode: "insensitive" } } },
      { patient: { mrn: { contains: params.search, mode: "insensitive" } } },
    ];
  }

  return prisma.admission.findMany({
    where,
    orderBy: { dischargeOrderedAt: "desc" },
    include: {
      patient: { select: { fullName: true, mrn: true } },
      admittingPhysician: { select: { fullName: true } },
      ward: { select: { name: true } },
      bed: true,
    },
  });
}

export async function orderDischarge(
  admissionId: string,
  data: { reason?: string },
) {
  const admission = await prisma.admission.findUnique({
    where: { id: admissionId },
  });
  if (!admission) throw new AppError("Admission not found", 404);
  if (admission.status === "DISCHARGED")
    throw new AppError("Already discharged", 400);

  return prisma.admission.update({
    where: { id: admissionId },
    data: {
      status: "DISCHARGE_ORDERED",
      dischargeOrderedAt: new Date(),
      dischargeReason: data.reason,
    },
  });
}

export async function approveDischarge(admissionId: string) {
  const admission = await prisma.admission.findUnique({
    where: { id: admissionId },
  });
  if (!admission) throw new AppError("Admission not found", 404);
  if (admission.status !== "DISCHARGE_ORDERED")
    throw new AppError("Discharge is not ordered yet", 400);

  return prisma.$transaction(async (tx) => {
    const updated = await tx.admission.update({
      where: { id: admissionId },
      data: {
        status: "DISCHARGED",
        dischargeDate: new Date(),
      },
    });

    await tx.bed.update({
      where: { id: admission.bedId },
      data: { status: "FREE" },
    });

    return updated;
  });
}

/* ================= BED STATUS (Dashboard) ================= */

export async function getBedStatus() {
  const wards = await prisma.ward.findMany({
    include: {
      bedrooms: {
        include: { beds: true },
      },
    },
    orderBy: { name: "asc" },
  });

  let total = 0,
    free = 0,
    taken = 0,
    maintenance = 0,
    inactive = 0;

  const wardSummary = wards.map((w) => {
    const beds = w.bedrooms.flatMap((br) => br.beds);
    const counts = {
      total: beds.length,
      free: beds.filter((b) => b.status === "FREE").length,
      taken: beds.filter((b) => b.status === "TAKEN").length,
      maintenance: beds.filter((b) => b.status === "MAINTENANCE").length,
      inactive: beds.filter((b) => b.status === "INACTIVE").length,
    };
    total += counts.total;
    free += counts.free;
    taken += counts.taken;
    maintenance += counts.maintenance;
    inactive += counts.inactive;

    return {
      id: w.id,
      name: w.name,
      ...counts,
    };
  });

  return {
    counters: { total, free, taken, maintenance, inactive },
    wards: wardSummary,
  };
}