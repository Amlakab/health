import { useQuery } from "@tanstack/react-query";
import axiosClient from "../../api/axiosClient";

const unwrap = <T = any>(res: any): T => res?.data?.data ?? res?.data ?? res;

export function useFees(params?: { search?: string; feeType?: string }) {
  return useQuery({
    queryKey: ["financial", "fees", params],
    queryFn: async () =>
      unwrap(
        await axiosClient.get("/financial/fees", {
          params: {
            search: params?.search || undefined,
            feeType: params?.feeType || undefined,
          },
        }),
      ),
  });
}

export function usePayments(params: {
  patientName?: string;
  date?: string;
  feeType?: string;
  page?: number;
  limit?: number;
}) {
  return useQuery({
    queryKey: ["financial", "payments", params],
    queryFn: async () =>
      unwrap(
        await axiosClient.get("/financial/payment", {
          params: {
            patientName: params.patientName || undefined,
            date: params.date || undefined,
            feeType: params.feeType || undefined,
            page: params.page ?? 1,
            limit: params.limit ?? 10,
          },
        }),
      ),
  });
}

export function usePatientPaymentDetail(
  pid?: string,
  filters?: { status?: string; date?: string; feeType?: string },
) {
  return useQuery({
    queryKey: ["financial", "payment", pid, filters],
    queryFn: async () =>
      unwrap(
        await axiosClient.get(`/financial/payment/${pid}`, {
          params: {
            status: filters?.status || undefined,
            date: filters?.date || undefined,
            feeType: filters?.feeType || undefined,
          },
        }),
      ),
    enabled: !!pid,
  });
}

export function usePosUsers() {
  return useQuery({
    queryKey: ["financial", "pos-users"],
    queryFn: async () => unwrap(await axiosClient.get("/financial/pos-users")),
  });
}

export function useCorrelatedFees(params?: { feeType?: string; subFeeType?: string }) {
  return useQuery({
    queryKey: ["financial", "correlated-fees", params],
    queryFn: async () =>
      unwrap(
        await axiosClient.get("/financial/correlated-fee", {
          params: {
            feeType: params?.feeType || undefined,
            subFeeType: params?.subFeeType || undefined,
          },
        }),
      ),
  });
}

export function useTimeBasedPricing() {
  return useQuery({
    queryKey: ["financial", "time-based-pricing"],
    queryFn: async () =>
      unwrap(await axiosClient.get("/financial/time-based-pricing")),
  });
}

export function useDeposits(params?: { status?: string; approvalStatus?: string }) {
  return useQuery({
    queryKey: ["financial", "deposits", params],
    queryFn: async () =>
      unwrap(
        await axiosClient.get("/financial/deposit", {
          params: {
            status: params?.status || undefined,
            approvalStatus: params?.approvalStatus || undefined,
          },
        }),
      ),
  });
}

export function useDepositSettings() {
  return useQuery({
    queryKey: ["financial", "deposit-settings"],
    queryFn: async () =>
      unwrap(await axiosClient.get("/financial/deposit-setting")),
  });
}

export function useMedicalCheckupPackages() {
  return useQuery({
    queryKey: ["financial", "medical-checkup-packages"],
    queryFn: async () =>
      unwrap(await axiosClient.get("/financial/medical-checkup-package")),
  });
}

export function useCreditPackages() {
  return useQuery({
    queryKey: ["financial", "credit-packages"],
    queryFn: async () =>
      unwrap(await axiosClient.get("/financial/credit-package")),
  });
}

export function useDiscountRequests(params?: {
  status?: string;
  fromDate?: string;
  toDate?: string;
}) {
  return useQuery({
    queryKey: ["financial", "discount-requests", params],
    queryFn: async () =>
      unwrap(
        await axiosClient.get("/financial/discount-request", {
          params: {
            status: params?.status || undefined,
            fromDate: params?.fromDate || undefined,
            toDate: params?.toDate || undefined,
          },
        }),
      ),
  });
}