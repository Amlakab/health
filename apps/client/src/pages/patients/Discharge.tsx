import { useState } from "react";
import { format } from "date-fns";
import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Skeleton } from "../../components/primitives/Skeleton";
import { EmptyState } from "../../components/primitives/EmptyState";
import { useDischargeOrders } from "../../hooks/queries/useBedManagement";
import { useApproveDischarge } from "../../hooks/mutations/useBedMutations";

export default function Discharge() {
  const [filters, setFilters] = useState({ search: "", status: "DISCHARGE_ORDERED" });
  const { data, isLoading } = useDischargeOrders(filters);
  const approve = useApproveDischarge();
  const rows: any[] = Array.isArray(data) ? data : (data as any)?.data ?? [];

  return (
    <div className="space-y-4 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Discharge Orders</h1>
      </div>

      <div className="flex flex-wrap gap-2">
        <input className="flex-1 rounded border px-3 py-1.5 text-sm" placeholder="Search Text"
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })} />
        <select className="rounded border px-3 py-1.5 text-sm" value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
          <option value="DISCHARGE_ORDERED">Ordered</option>
          <option value="DISCHARGED">Discharged</option>
        </select>
      </div>

      {isLoading && <Skeleton className="h-64" />}
      {!isLoading && rows.length === 0 && (
        <EmptyState title="No discharge orders" description="No orders in this state." />
      )}

      {!isLoading && rows.length > 0 && (
        <Card>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead className="bg-gray-100 text-left">
                <tr>
                  <th className="px-3 py-2">MRN</th>
                  <th className="px-3 py-2">Name</th>
                  <th className="px-3 py-2">Ward</th>
                  <th className="px-3 py-2">Date</th>
                  <th className="px-3 py-2">Department Specialty</th>
                  <th className="px-3 py-2">Admission Date</th>
                  <th className="px-3 py-2">Number of Days</th>
                  <th className="px-3 py-2">Status</th>
                  <th className="px-3 py-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r: any) => {
                  const days = r.dischargeDate
                    ? Math.ceil((new Date(r.dischargeDate).getTime() - new Date(r.admissionDate).getTime()) / (1000 * 60 * 60 * 24))
                    : Math.ceil((Date.now() - new Date(r.admissionDate).getTime()) / (1000 * 60 * 60 * 24));
                  return (
                    <tr key={r.id} className="border-t hover:bg-gray-50">
                      <td className="px-3 py-2">{r.patient?.mrn}</td>
                      <td className="px-3 py-2">{r.patient?.fullName}</td>
                      <td className="px-3 py-2">{r.ward?.name}</td>
                      <td className="px-3 py-2">{r.dischargeOrderedAt ? format(new Date(r.dischargeOrderedAt), "yyyy-MM-dd HH:mm") : "—"}</td>
                      <td className="px-3 py-2">{r.admittingPhysician?.fullName ?? "—"}</td>
                      <td className="px-3 py-2">{format(new Date(r.admissionDate), "yyyy-MM-dd")}</td>
                      <td className="px-3 py-2">{days}</td>
                      <td className="px-3 py-2">
                        <Badge variant={r.status === "DISCHARGED" ? "default" : "secondary"}>
                          {r.status}
                        </Badge>
                      </td>
                      <td className="px-3 py-2 text-right">
                        {r.status === "DISCHARGE_ORDERED" && (
                          <Button size="sm" onClick={() => approve.mutate(r.id)} disabled={approve.isPending}>
                            Approve Discharge
                          </Button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}