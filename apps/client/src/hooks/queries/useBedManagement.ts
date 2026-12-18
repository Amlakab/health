import { useQuery } from "@tanstack/react-query";
import axiosClient from "../../api/axiosClient";

const unwrap = <T = any>(res: any): T => res?.data?.data ?? res?.data ?? res;

export function useAssignments(params?: { search?: string; status?: string }) {
  return useQuery({
    queryKey: ["bed", "assignments", params],
    queryFn: async () =>
      unwrap(
        await axiosClient.get("/bed-management/assignment", {
          params: {
            search: params?.search || undefined,
            status: params?.status || "ADMITTED",
          },
        }),
      ),
  });
}

export function useDischargeOrders(params?: { search?: string; status?: string }) {
  return useQuery({
    queryKey: ["bed", "discharge", params],
    queryFn: async () =>
      unwrap(
        await axiosClient.get("/bed-management/discharge", {
          params: {
            search: params?.search || undefined,
            status: params?.status || "DISCHARGE_ORDERED",
          },
        }),
      ),
  });
}

export function useBedStatus() {
  return useQuery({
    queryKey: ["bed", "status"],
    queryFn: async () =>
      unwrap(await axiosClient.get("/bed-management/status")),
  });
}