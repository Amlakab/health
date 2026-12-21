import { useState } from "react";
import { toast } from "sonner";
import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Skeleton } from "../../components/primitives/Skeleton";
import { EmptyState } from "../../components/primitives/EmptyState";
import {
  Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle,
} from "../../components/ui/dialog";
import { useDiscountRequests } from "../../hooks/queries/useFinancial";
import {
  useCreateDiscountRequest, useRespondDiscountRequest,
} from "../../hooks/mutations/useFinancialMutations";

export default function DiscountRequest() {
  const [filters, setFilters] = useState({ status: "", fromDate: "", toDate: "" });
  const { data, isLoading } = useDiscountRequests(filters);
  const create = useCreateDiscountRequest();
  const respond = useRespondDiscountRequest();
  const rows: any[] = Array.isArray(data) ? data : (data as any)?.data ?? [];

  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({
    patientName: "", mrn: "", feeName: "", feeAmount: 0, requestedAmount: 0, remark: "",
  });

  const [respondTarget, setRespondTarget] = useState<any>(null);
  const [respondForm, setRespondForm] = useState({
    status: "APPROVED" as "APPROVED" | "REJECTED" | "CANCELLED",
    discountedAmount: 0, remark: "",
  });

  const saveCreate = () => {
    if (!form.patientName || !form.mrn || !form.feeName) {
      return toast.error("Patient Name, MRN, and Fee Name are required");
    }
    create.mutate(form, {
      onSuccess: () => {
        setShowCreate(false);
        setForm({ patientName: "", mrn: "", feeName: "", feeAmount: 0, requestedAmount: 0, remark: "" });
      },
    });
  };

  const saveRespond = () => {
    if (!respondTarget) return;
    respond.mutate(
      { id: respondTarget.id, data: respondForm },
      { onSuccess: () => setRespondTarget(null) },
    );
  };

  return (
    <div className="space-y-4 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Discount Request</h1>
        <Button onClick={() => setShowCreate(true)}>+ New Request</Button>
      </div>

      <div className="flex flex-wrap gap-2">
        <input className="rounded border px-3 py-1.5 text-sm" placeholder="Status"
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })} />
        <input type="date" className="rounded border px-3 py-1.5 text-sm" value={filters.fromDate}
          onChange={(e) => setFilters({ ...filters, fromDate: e.target.value })} />
        <input type="date" className="rounded border px-3 py-1.5 text-sm" value={filters.toDate}
          onChange={(e) => setFilters({ ...filters, toDate: e.target.value })} />
      </div>

      {isLoading && <Skeleton className="h-64" />}
      {!isLoading && rows.length === 0 && (
        <EmptyState title="No discount requests" description="Create your first request." />
      )}

      {!isLoading && rows.length > 0 && (
        <Card>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead className="bg-gray-100 text-left">
                <tr>
                  <th className="px-3 py-2">Patient</th>
                  <th className="px-3 py-2">MRN</th>
                  <th className="px-3 py-2">Fee</th>
                  <th className="px-3 py-2">Amount</th>
                  <th className="px-3 py-2">Requested</th>
                  <th className="px-3 py-2">Status</th>
                  <th className="px-3 py-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r: any) => (
                  <tr key={r.id} className="border-t hover:bg-gray-50">
                    <td className="px-3 py-2">{r.patientName}</td>
                    <td className="px-3 py-2">{r.mrn}</td>
                    <td className="px-3 py-2">{r.feeName}</td>
                    <td className="px-3 py-2">{r.feeAmount}</td>
                    <td className="px-3 py-2">{r.requestedAmount}</td>
                    <td className="px-3 py-2">
                      <Badge variant={r.status === "APPROVED" ? "default" : r.status === "REJECTED" ? "destructive" : "secondary"}>
                        {r.status}
                      </Badge>
                    </td>
                    <td className="px-3 py-2 text-right">
                      {r.status === "SENT" && (
                        <Button size="sm" onClick={() => {
                          setRespondTarget(r);
                          setRespondForm({ status: "APPROVED", discountedAmount: 0, remark: "" });
                        }}>Respond</Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader><DialogTitle>Create Discount Request</DialogTitle></DialogHeader>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-sm">Patient Name
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.patientName}
                onChange={(e) => setForm({ ...form, patientName: e.target.value })} />
            </label>
            <label className="text-sm">MRN
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.mrn}
                onChange={(e) => setForm({ ...form, mrn: e.target.value })} />
            </label>
            <label className="text-sm">Fee Name
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.feeName}
                onChange={(e) => setForm({ ...form, feeName: e.target.value })} />
            </label>
            <label className="text-sm">Fee Amount
              <input type="number" className="mt-1 w-full rounded border px-2 py-1" value={form.feeAmount}
                onChange={(e) => setForm({ ...form, feeAmount: Number(e.target.value) })} />
            </label>
            <label className="text-sm">Requested Amount
              <input type="number" className="mt-1 w-full rounded border px-2 py-1" value={form.requestedAmount}
                onChange={(e) => setForm({ ...form, requestedAmount: Number(e.target.value) })} />
            </label>
            <label className="col-span-2 text-sm">Remark
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.remark}
                onChange={(e) => setForm({ ...form, remark: e.target.value })} />
            </label>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreate(false)}>Cancel</Button>
            <Button onClick={saveCreate} disabled={create.isPending}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!respondTarget} onOpenChange={(o) => !o && setRespondTarget(null)}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader><DialogTitle>Respond to Discount Request</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <label className="block text-sm">Status
              <select className="mt-1 w-full rounded border px-2 py-1" value={respondForm.status}
                onChange={(e) => setRespondForm({ ...respondForm, status: e.target.value as any })}>
                <option value="APPROVED">APPROVED</option>
                <option value="REJECTED">REJECTED</option>
                <option value="CANCELLED">CANCELLED</option>
              </select>
            </label>
            <label className="block text-sm">Discounted Amount
              <input type="number" className="mt-1 w-full rounded border px-2 py-1" value={respondForm.discountedAmount}
                onChange={(e) => setRespondForm({ ...respondForm, discountedAmount: Number(e.target.value) })} />
            </label>
            <label className="block text-sm">Remark
              <input className="mt-1 w-full rounded border px-2 py-1" value={respondForm.remark}
                onChange={(e) => setRespondForm({ ...respondForm, remark: e.target.value })} />
            </label>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRespondTarget(null)}>Cancel</Button>
            <Button onClick={saveRespond} disabled={respond.isPending}>Submit</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}