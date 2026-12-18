import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import axiosClient from "../../api/axiosClient";

export function useCreateFee() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => axiosClient.post("/financial/fees", data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["financial", "fees"] });
      toast.success("Fee created");
    },
    onError: (e: any) => toast.error(e?.message || "Failed to create fee"),
  });
}

export function useUpdateFee() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      axiosClient.put(`/financial/fees/${id}`, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["financial", "fees"] });
      toast.success("Fee updated");
    },
    onError: (e: any) => toast.error(e?.message || "Failed"),
  });
}

export function useDeleteFee() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => axiosClient.delete(`/financial/fees/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["financial", "fees"] });
      toast.success("Fee deleted");
    },
    onError: (e: any) => toast.error(e?.message || "Failed"),
  });
}

export function useCreatePaymentLine() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => axiosClient.post("/financial/payment", data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["financial", "payments"] });
      toast.success("Payment created");
    },
    onError: (e: any) => toast.error(e?.message || "Failed"),
  });
}

export function useApprovePayment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      axiosClient.post(`/financial/payment/${id}/approve`, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["financial", "payments"] });
      toast.success("Payment approved");
    },
    onError: (e: any) => toast.error(e?.message || "Failed"),
  });
}

export function useCreatePosUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => axiosClient.post("/financial/pos-users", data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["financial", "pos-users"] });
      toast.success("POS user created");
    },
    onError: (e: any) => toast.error(e?.message || "Failed"),
  });
}

export function useUpdatePosUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      axiosClient.put(`/financial/pos-users/${id}`, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["financial", "pos-users"] });
      toast.success("POS user updated");
    },
    onError: (e: any) => toast.error(e?.message || "Failed"),
  });
}

export function useCreateCorrelatedFee() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => axiosClient.post("/financial/correlated-fee", data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["financial", "correlated-fees"] });
      toast.success("Correlated fee created");
    },
    onError: (e: any) => toast.error(e?.message || "Failed"),
  });
}

export function useCreateTimeBasedPricing() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => axiosClient.post("/financial/time-based-pricing", data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["financial", "time-based-pricing"] });
      toast.success("Time-based pricing created");
    },
    onError: (e: any) => toast.error(e?.message || "Failed"),
  });
}

export function useUpdateTimeBasedPricing() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      axiosClient.put(`/financial/time-based-pricing/${id}`, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["financial", "time-based-pricing"] });
      toast.success("Time-based pricing updated");
    },
    onError: (e: any) => toast.error(e?.message || "Failed"),
  });
}

export function useCreateDeposit() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => axiosClient.post("/financial/deposit", data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["financial", "deposits"] });
      toast.success("Deposit created");
    },
    onError: (e: any) => toast.error(e?.message || "Failed"),
  });
}

export function useCreateDepositSetting() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => axiosClient.post("/financial/deposit-setting", data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["financial", "deposit-settings"] });
      toast.success("Deposit setting created");
    },
    onError: (e: any) => toast.error(e?.message || "Failed"),
  });
}

export function useUpdateDepositSetting() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      axiosClient.put(`/financial/deposit-setting/${id}`, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["financial", "deposit-settings"] });
      toast.success("Deposit setting updated");
    },
    onError: (e: any) => toast.error(e?.message || "Failed"),
  });
}

export function useCreateMedicalCheckupPackage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: any) =>
      axiosClient.post("/financial/medical-checkup-package", data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["financial", "medical-checkup-packages"] });
      toast.success("Package created");
    },
    onError: (e: any) => toast.error(e?.message || "Failed"),
  });
}

export function useCreateCreditPackage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => axiosClient.post("/financial/credit-package", data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["financial", "credit-packages"] });
      toast.success("Credit package created");
    },
    onError: (e: any) => toast.error(e?.message || "Failed"),
  });
}

export function useCreateDiscountRequest() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => axiosClient.post("/financial/discount-request", data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["financial", "discount-requests"] });
      toast.success("Discount request created");
    },
    onError: (e: any) => toast.error(e?.message || "Failed"),
  });
}

export function useRespondDiscountRequest() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      axiosClient.post(`/financial/discount-request/${id}/respond`, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["financial", "discount-requests"] });
      toast.success("Discount request updated");
    },
    onError: (e: any) => toast.error(e?.message || "Failed"),
  });
}