import { useState } from "react";
import { toast } from "sonner";
import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Skeleton } from "../../components/primitives/Skeleton";
import { EmptyState } from "../../components/primitives/EmptyState";
import {
  Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle,
} from "../../components/ui/dialog";
import { useCorrelatedFees } from "../../hooks/queries/useFinancial";
import { useCreateCorrelatedFee } from "../../hooks/mutations/useFinancialMutations";

export default function CorrelatedFee() {
  const [filters, setFilters] = useState({ feeType: "", subFeeType: "" });
  const { data, isLoading } = useCorrelatedFees(filters);
  const create = useCreateCorrelatedFee();
  const rows: any[] = Array.isArray(data) ? data : (data as any)?.data ?? [];

  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ feeType: "", subFeeType: "", target: "", feeId: "" });

  const save = () => {
    if (!form.feeType || !form.feeId) return toast.error("Fee Type and Fee ID required");
    create.mutate(form, {
      onSuccess: () => {
        setShow(false);
        setForm({ feeType: "", subFeeType: "", target: "", feeId: "" });
      },
    });
  };

  return (
    <div className="space-y-4 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Correlated Fee</h1>
        <Button onClick={() => setShow(true)}>+ New Correlated Fee</Button>
      </div>

      <div className="flex gap-2">
        <input className="rounded border px-3 py-1.5 text-sm" placeholder="Fee Type"
          value={filters.feeType}
          onChange={(e) => setFilters({ ...filters, feeType: e.target.value })} />
        <input className="rounded border px-3 py-1.5 text-sm" placeholder="Sub Fee Type"
          value={filters.subFeeType}
          onChange={(e) => setFilters({ ...filters, subFeeType: e.target.value })} />
      </div>

      {isLoading && <Skeleton className="h-64" />}
      {!isLoading && rows.length === 0 && (
        <EmptyState title="No correlated fees" description="Link fees together." />
      )}

      {!isLoading && rows.length > 0 && (
        <Card>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead className="bg-gray-100 text-left">
                <tr>
                  <th className="px-3 py-2">Fee Type</th>
                  <th className="px-3 py-2">Sub Fee Type</th>
                  <th className="px-3 py-2">Target</th>
                  <th className="px-3 py-2">Linked Fee</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r: any) => (
                  <tr key={r.id} className="border-t hover:bg-gray-50">
                    <td className="px-3 py-2">{r.feeType}</td>
                    <td className="px-3 py-2">{r.subFeeType ?? "—"}</td>
                    <td className="px-3 py-2">{r.target ?? "—"}</td>
                    <td className="px-3 py-2">{r.fee?.name ?? r.feeId}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      <Dialog open={show} onOpenChange={setShow}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader><DialogTitle>Create Correlated Fee</DialogTitle></DialogHeader>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-sm">Fee Type
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.feeType}
                onChange={(e) => setForm({ ...form, feeType: e.target.value })} />
            </label>
            <label className="text-sm">Sub Fee Type
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.subFeeType}
                onChange={(e) => setForm({ ...form, subFeeType: e.target.value })} />
            </label>
            <label className="text-sm">Target
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.target}
                onChange={(e) => setForm({ ...form, target: e.target.value })} />
            </label>
            <label className="text-sm">Fee ID
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.feeId}
                onChange={(e) => setForm({ ...form, feeId: e.target.value })} />
            </label>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShow(false)}>Cancel</Button>
            <Button onClick={save} disabled={create.isPending}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}