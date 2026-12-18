import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import axiosClient from "../../api/axiosClient";

export function useCreateAdmission() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => axiosClient.post("/bed-management/admission", data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["bed"] });
      toast.success("Patient admitted");
    },
    onError: (e: any) => toast.error(e?.message || "Failed to admit"),
  });
}

export function useOrderDischarge() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      axiosClient.post(`/bed-management/discharge/${id}/order`, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["bed"] });
      toast.success("Discharge ordered");
    },
    onError: (e: any) => toast.error(e?.message || "Failed"),
  });
}

export function useApproveDischarge() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      axiosClient.post(`/bed-management/discharge/${id}/approve`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["bed"] });
      toast.success("Discharge approved");
    },
    onError: (e: any) => toast.error(e?.message || "Failed"),
  });
}