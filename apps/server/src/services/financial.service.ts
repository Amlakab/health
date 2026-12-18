import { prisma } from "../config/db.js";
import { AppError } from "../utils/AppError.js";
import type { Prisma } from "@prisma/client";

/* ================= FEES ================= */

export async function getFees(params: { search?: string; feeType?: string }) {
  const where: Prisma.FeeWhereInput = { deletedAt: null };
  if (params.search) where.name = { contains: params.search, mode: "insensitive" };
  if (params.feeType) where.feeType = params.feeType;

  return prisma.fee.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });
}

export async function getFeeById(id: string) {
  const fee = await prisma.fee.findFirst({ where: { id, deletedAt: null } });
  if (!fee) throw new AppError("Fee not found", 404);
  return fee;
}

export async function createFee(data: {
  name: string;
  price: number;
  feeType: string;
  paymentSeason?: "NORMAL" | "EMERGENCY" | "INPATIENT" | "OUTPATIENT";
  vatStatus?: "NO_VAT" | "VAT";
  patientType?: string;
  serviceType?: string;
  itemCode?: string;
}) {
  if (!data.name || data.price === undefined || !data.feeType) {
    throw new AppError("name, price and feeType are required", 400);
  }

  return prisma.fee.create({
    data: {
      name: data.name,
      price: data.price,
      feeType: data.feeType,
      paymentSeason: data.paymentSeason ?? "NORMAL",
      vatStatus: data.vatStatus ?? "NO_VAT",
      patientType: data.patientType ?? "All",
      serviceType: data.serviceType,
      itemCode: data.itemCode,
    },
  });
}

export async function updateFee(id: string, data: Prisma.FeeUpdateInput) {
  return prisma.fee.update({ where: { id }, data });
}

export async function deleteFee(id: string) {
  return prisma.fee.update({
    where: { id },
    data: { deletedAt: new Date() },
  });
}

/* ================= PAYMENT ================= */

export async function getPaymentsTable(params: {
  patientName?: string;
  date?: string;
  feeType?: string;
  page: number;
  limit: number;
}) {
  const where: Prisma.PaymentLineWhereInput = {};

  if (params.patientName) {
    where.patientName = { contains: params.patientName, mode: "insensitive" };
  }

  if (params.date) {
    const start = new Date(params.date);
    const end = new Date(params.date);
    start.setHours(0, 0, 0, 0);
    end.setHours(23, 59, 59, 999);
    where.orderedDate = { gte: start, lte: end };
  }

  if (params.feeType) {
    where.fee = { feeType: params.feeType };
  }

  const [rows, total] = await Promise.all([
    prisma.paymentLine.findMany({
      where,
      include: { fee: true },
      orderBy: { orderedDate: "desc" },
      skip: (params.page - 1) * params.limit,
      take: params.limit,
    }),
    prisma.paymentLine.count({ where }),
  ]);

  const byPatient = new Map<
    string,
    {
      pid: string;
      patient: string;
      phone: string | null;
      notPaid: number;
      paid: number;
      remainingPrice: number;
    }
  >();

  for (const row of rows) {
    if (!byPatient.has(row.pid)) {
      byPatient.set(row.pid, {
        pid: row.pid,
        patient: row.patientName,
        phone: row.phone,
        notPaid: 0,
        paid: 0,
        remainingPrice: 0,
      });
    }

    const item = byPatient.get(row.pid)!;
    if (row.status === "Not Paid") item.notPaid += 1;
    else item.paid += 1;

    const net = Number(row.netPrice);
    if (row.status !== "Paid") item.remainingPrice += net;
  }

  return {
    data: Array.from(byPatient.values()),
    total,
    page: params.page,
    limit: params.limit,
  };
}

export async function getPatientPaymentDetail(
  pid: string,
  filters: { status?: string; date?: string; feeType?: string }
) {
  const where: Prisma.PaymentLineWhereInput = { pid };

  if (filters.status) where.status = filters.status;

  if (filters.date) {
    const start = new Date(filters.date);
    const end = new Date(filters.date);
    start.setHours(0, 0, 0, 0);
    end.setHours(23, 59, 59, 999);
    where.orderedDate = { gte: start, lte: end };
  }

  if (filters.feeType) {
    where.fee = { feeType: filters.feeType };
  }

  const lines = await prisma.paymentLine.findMany({
    where,
    include: { fee: true },
    orderBy: { orderedDate: "desc" },
  });

  const totalPrice = lines.reduce(
    (s, l) => s + Number(l.price) * l.quantity,
    0
  );
  const totalAdditional = lines.reduce(
    (s, l) => s + Number(l.additionalPayment),
    0
  );
  const totalDiscount = lines.reduce(
    (s, l) => s + Number(l.discountPayment),
    0
  );
  const totalNet = lines.reduce((s, l) => s + Number(l.netPrice), 0);

  return {
    patient: {
      pid,
      patientName: lines[0]?.patientName ?? "",
      phone: lines[0]?.phone ?? "",
    },
    unpaid: lines.filter((l) => l.status === "Not Paid"),
    paid: lines.filter((l) => l.status === "Paid"),
    summary: {
      totalPrice,
      totalAdditionalPrice: totalAdditional,
      totalDiscountPrice: totalDiscount,
      totalNetPrice: totalNet,
      totalPatientPrice: totalNet,
    },
  };
}

export async function createPaymentLine(data: {
  pid: string;
  patientName: string;
  phone?: string;
  feeId?: string;
  quantity?: number;
  price: number;
  additionalPayment?: number;
  discountPayment?: number;
  provider?: string;
  cashierId?: string;
  paymentType?: string;
  tinNumber?: string;
}) {
  if (!data.pid || !data.patientName || data.price === undefined) {
    throw new AppError("pid, patientName and price are required", 400);
  }

  const quantity = data.quantity ?? 1;
  const netPrice =
    Number(data.price) * Number(quantity) +
    Number(data.additionalPayment ?? 0) -
    Number(data.discountPayment ?? 0);

  return prisma.paymentLine.create({
    data: {
      pid: data.pid,
      patientName: data.patientName,
      phone: data.phone,
      feeId: data.feeId,
      quantity,
      price: data.price,
      additionalPayment: data.additionalPayment ?? 0,
      discountPayment: data.discountPayment ?? 0,
      netPrice,
      status: "Not Paid",
      provider: data.provider,
      cashierId: data.cashierId,
      paymentType: data.paymentType,
      tinNumber: data.tinNumber,
    },
  });
}

export async function approvePayment(
  id: string,
  cashierId: string,
  body: { tinNumber?: string; paymentType?: string }
) {
  return prisma.paymentLine.update({
    where: { id },
    data: {
      status: "Paid",
      paidDate: new Date(),
      cashierId,
      tinNumber: body.tinNumber,
      paymentType: body.paymentType,
    },
  });
}

/* ================= POS USERS ================= */

export async function getPosUsers() {
  return prisma.posMachineUser.findMany({
    orderBy: { startDate: "desc" },
  });
}

export async function createPosUser(data: {
  userId: string;
  posMachineId: string;
  startDate?: string;
  endDate?: string;
}) {
  if (!data.userId || !data.posMachineId) {
    throw new AppError("userId and posMachineId are required", 400);
  }

  return prisma.posMachineUser.create({
    data: {
      userId: data.userId,
      posMachineId: data.posMachineId,
      startDate: data.startDate ? new Date(data.startDate) : new Date(),
      endDate: data.endDate ? new Date(data.endDate) : null,
    },
  });
}

export async function updatePosUser(
  id: string,
  data: { posMachineId?: string; endDate?: string; status?: string }
) {
  return prisma.posMachineUser.update({
    where: { id },
    data: {
      ...(data.posMachineId ? { posMachineId: data.posMachineId } : {}),
      ...(data.endDate ? { endDate: new Date(data.endDate) } : {}),
      ...(data.status ? { status: data.status } : {}),
    },
  });
}

/* ================= CORRELATED FEE ================= */

export async function getCorrelatedFees(params: {
  feeType?: string;
  subFeeType?: string;
}) {
  const where: Prisma.CorrelatedFeeWhereInput = {};
  if (params.feeType) where.feeType = params.feeType;
  if (params.subFeeType) where.subFeeType = params.subFeeType;

  return prisma.correlatedFee.findMany({
    where,
    include: { fee: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function createCorrelatedFee(data: {
  feeType: string;
  subFeeType?: string;
  target?: string;
  feeId: string;
}) {
  if (!data.feeType || !data.feeId) {
    throw new AppError("feeType and feeId are required", 400);
  }

  return prisma.correlatedFee.create({
    data: {
      feeType: data.feeType,
      subFeeType: data.subFeeType,
      target: data.target,
      feeId: data.feeId,
    },
  });
}

/* ================= TIME BASED PRICING ================= */

export async function getTimeBasedPricing() {
  return prisma.timeBasedPricing.findMany({
    orderBy: { startTime: "desc" },
  });
}

export async function createTimeBasedPricing(data: {
  title: string;
  adjustmentType: string;
  startTime: string;
  endTime: string;
  priceColumn?: string;
  description?: string;
}) {
  if (!data.title || !data.adjustmentType || !data.startTime || !data.endTime) {
    throw new AppError(
      "title, adjustmentType, startTime and endTime are required",
      400
    );
  }

  return prisma.timeBasedPricing.create({
    data: {
      title: data.title,
      adjustmentType: data.adjustmentType,
      startTime: new Date(data.startTime),
      endTime: new Date(data.endTime),
      priceColumn: data.priceColumn ?? "price",
      description: data.description,
    },
  });
}

export async function updateTimeBasedPricing(
  id: string,
  data: {
    title?: string;
    adjustmentType?: string;
    startTime?: string;
    endTime?: string;
    priceColumn?: string;
    description?: string;
  }
) {
  return prisma.timeBasedPricing.update({
    where: { id },
    data: {
      ...(data.title ? { title: data.title } : {}),
      ...(data.adjustmentType ? { adjustmentType: data.adjustmentType } : {}),
      ...(data.startTime ? { startTime: new Date(data.startTime) } : {}),
      ...(data.endTime ? { endTime: new Date(data.endTime) } : {}),
      ...(data.priceColumn ? { priceColumn: data.priceColumn } : {}),
      ...(data.description !== undefined ? { description: data.description } : {}),
    },
  });
}

/* ================= DEPOSIT ================= */

export async function getDeposits(params: {
  status?: string;
  approvalStatus?: string;
}) {
  const where: Prisma.DepositWhereInput = {};
  // NOTE: if Deposit has separate columns, set each separately.
  // If it only has overrideStatus, use ONE (status ?? approvalStatus).
  if (params.status) where.overrideStatus = params.status;
  if (params.approvalStatus) where.overrideStatus = params.approvalStatus;

  return prisma.deposit.findMany({
    where,
    orderBy: { startDate: "desc" },
  });
}

export async function createDeposit(data: {
  pid: string;
  patientName?: string;
  telephone?: string;
  currentAmount: number;
  remark?: string;
  paymentType?: string;
  tinNumber?: string;
  crv?: string;
  creditType?: string;
  createdById?: string;
}) {
  if (!data.pid || data.currentAmount === undefined) {
    throw new AppError("pid and currentAmount are required", 400);
  }

  return prisma.deposit.create({
    data: {
      pid: data.pid,
      patientName: data.patientName,
      telephone: data.telephone,
      currentAmount: data.currentAmount,
      remark: data.remark,
      paymentType: data.paymentType,
      tinNumber: data.tinNumber,
      crv: data.crv,
      creditType: data.creditType,
      createdById: data.createdById,
    },
  });
}

export async function getDepositHistory(
  pid: string,
  params: { fromDate?: string; toDate?: string }
) {
  const where: Prisma.DepositWhereInput = { pid };

  if (params.fromDate || params.toDate) {
    where.startDate = {};
    if (params.fromDate) where.startDate.gte = new Date(params.fromDate);
    if (params.toDate) where.startDate.lte = new Date(params.toDate);
  }

  return prisma.deposit.findMany({
    where,
    orderBy: { startDate: "desc" },
  });
}

export async function getPatientDepositDetail(
  pid: string,
  filters: { orderedDate?: string; feeType?: string; groupBy?: string }
) {
  const deposits = await prisma.deposit.findMany({
    where: { pid },
    orderBy: { startDate: "desc" },
  });

  const totalDeposited = deposits.reduce(
    (sum, d) => sum + Number(d.currentAmount),
    0
  );

  const whereLine: Prisma.PaymentLineWhereInput = { pid };
  if (filters.orderedDate) {
    const start = new Date(filters.orderedDate);
    const end = new Date(filters.orderedDate);
    start.setHours(0, 0, 0, 0);
    end.setHours(23, 59, 59, 999);
    whereLine.orderedDate = { gte: start, lte: end };
  }
  if (filters.feeType) whereLine.fee = { feeType: filters.feeType };

  const lines = await prisma.paymentLine.findMany({
    where: whereLine,
    include: { fee: true },
    orderBy: { orderedDate: "desc" },
  });

  const totalUsed = lines
    .filter((l) => l.status === "Paid")
    .reduce((sum, l) => sum + Number(l.netPrice), 0);

  return {
    patient: {
      pid,
      patientName: deposits[0]?.patientName ?? lines[0]?.patientName ?? "",
    },
    counters: {
      deposited: totalDeposited,
      used: totalUsed,
      remaining: totalDeposited - totalUsed,
    },
    history: deposits,
    payments: lines,
  };
}

/* ================= DEPOSIT SETTING ================= */

export async function getDepositSettings() {
  return prisma.depositSetting.findMany();
}

export async function createDepositSetting(data: {
  settingName: string;
  minBlockLimit?: number;
  warningLimit?: number;
}) {
  if (!data.settingName) throw new AppError("settingName is required", 400);

  return prisma.depositSetting.create({
    data: {
      settingName: data.settingName,
      minBlockLimit: data.minBlockLimit,
      warningLimit: data.warningLimit,
    },
  });
}

export async function updateDepositSetting(
  id: string,
  data: { settingName?: string; minBlockLimit?: number; warningLimit?: number }
) {
  return prisma.depositSetting.update({
    where: { id },
    data: {
      ...(data.settingName ? { settingName: data.settingName } : {}),
      ...(data.minBlockLimit !== undefined ? { minBlockLimit: data.minBlockLimit } : {}),
      ...(data.warningLimit !== undefined ? { warningLimit: data.warningLimit } : {}),
    },
  });
}

/* ================= PACKAGES ================= */

export async function getMedicalCheckupPackages() {
  return prisma.medicalCheckupPackage.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function createMedicalCheckupPackage(data: {
  name: string;
  price: number;
}) {
  if (!data.name || data.price === undefined) {
    throw new AppError("name and price are required", 400);
  }

  return prisma.medicalCheckupPackage.create({
    data: { name: data.name, price: data.price },
  });
}

export async function getCreditPackages() {
  return prisma.creditPackage.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function createCreditPackage(data: {
  name: string;
  description?: string;
}) {
  if (!data.name) throw new AppError("name is required", 400);

  return prisma.creditPackage.create({
    data: { name: data.name, description: data.description },
  });
}

/* ================= DISCOUNT REQUEST ================= */

export async function getDiscountRequests(params: {
  status?: string;
  fromDate?: string;
  toDate?: string;
}) {
  const where: Prisma.DiscountRequestWhereInput = {};
  if (params.status) where.status = params.status as any;

  if (params.fromDate || params.toDate) {
    where.requestDate = {};
    if (params.fromDate) where.requestDate.gte = new Date(params.fromDate);
    if (params.toDate) where.requestDate.lte = new Date(params.toDate);
  }

  return prisma.discountRequest.findMany({
    where,
    orderBy: { requestDate: "desc" },
  });
}

export async function createDiscountRequest(data: {
  patientName: string;
  mrn: string;
  feeName: string;
  feeAmount: number;
  requestedAmount: number;
  remark?: string;
  requestedById?: string;
}) {
  if (
    !data.patientName ||
    !data.mrn ||
    !data.feeName ||
    data.feeAmount === undefined ||
    data.requestedAmount === undefined
  ) {
    throw new AppError(
      "patientName, mrn, feeName, feeAmount and requestedAmount are required",
      400
    );
  }

  return prisma.discountRequest.create({
    data: {
      patientName: data.patientName,
      mrn: data.mrn,
      feeName: data.feeName,
      feeAmount: data.feeAmount,
      requestedAmount: data.requestedAmount,
      remark: data.remark,
      requestedById: data.requestedById,
      status: "SENT",
    },
  });
}

export async function respondDiscountRequest(
  id: string,
  responderId: string,
  body: {
    status: "APPROVED" | "REJECTED" | "CANCELLED";
    discountedAmount?: number;
    remark?: string;
  }
) {
  if (!["APPROVED", "REJECTED", "CANCELLED"].includes(body.status)) {
    throw new AppError("status must be APPROVED, REJECTED or CANCELLED", 400);
  }

  return prisma.discountRequest.update({
    where: { id },
    data: {
      status: body.status,
      discountedAmount: body.discountedAmount,
      remark: body.remark,
      respondDate: new Date(),
      responder: responderId,
    },
  });
}