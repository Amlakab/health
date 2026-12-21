import { useState } from "react";
import { toast } from "sonner";
import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Skeleton } from "../../components/primitives/Skeleton";
import { EmptyState } from "../../components/primitives/EmptyState";
import {
  Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle,
} from "../../components/ui/dialog";
import { useDeposits } from "../../hooks/queries/useFinancial";
import { useCreateDeposit } from "../../hooks/mutations/useFinancialMutations";

export default function Deposit() {
  const [filters, setFilters] = useState({ status: "", approvalStatus: "" });
  const { data, isLoading } = useDeposits(filters);
  const create = useCreateDeposit();
  const rows: any[] = Array.isArray(data) ? data : (data as any)?.data ?? [];

  const [show, setShow] = useState(false);
  const [form, setForm] = useState({
    pid: "", patientName: "", telephone: "", currentAmount: 0,
    remark: "", paymentType: "", tinNumber: "", crv: "", creditType: "",
  });

  const save = () => {
    if (!form.pid || !form.currentAmount) return toast.error("PID and Amount required");
    create.mutate(form, {
      onSuccess: () => {
        setShow(false);
        setForm({
          pid: "", patientName: "", telephone: "", currentAmount: 0,
          remark: "", paymentType: "", tinNumber: "", crv: "", creditType: "",
        });
      },
    });
  };

  return (
    <div className="space-y-4 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Deposit</h1>
        <Button onClick={() => setShow(true)}>+ New Deposit</Button>
      </div>

      <div className="flex gap-2">
        <input className="rounded border px-3 py-1.5 text-sm" placeholder="Status"
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })} />
        <input className="rounded border px-3 py-1.5 text-sm" placeholder="Approval Status"
          value={filters.approvalStatus}
          onChange={(e) => setFilters({ ...filters, approvalStatus: e.target.value })} />
      </div>

      {isLoading && <Skeleton className="h-64" />}
      {!isLoading && rows.length === 0 && (
        <EmptyState title="No deposits" description="Create a deposit record." />
      )}

      {!isLoading && rows.length > 0 && (
        <Card>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead className="bg-gray-100 text-left">
                <tr>
                  <th className="px-3 py-2">PID</th>
                  <th className="px-3 py-2">Patient</th>
                  <th className="px-3 py-2">Telephone</th>
                  <th className="px-3 py-2">Amount</th>
                  <th className="px-3 py-2">Payment Type</th>
                  <th className="px-3 py-2">Status</th>
                  <th className="px-3 py-2">Date</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r: any) => (
                  <tr key={r.id} className="border-t hover:bg-gray-50">
                    <td className="px-3 py-2">{r.pid}</td>
                    <td className="px-3 py-2">{r.patientName ?? "—"}</td>
                    <td className="px-3 py-2">{r.telephone ?? "—"}</td>
                    <td className="px-3 py-2">{r.currentAmount}</td>
                    <td className="px-3 py-2">{r.paymentType ?? "—"}</td>
                    <td className="px-3 py-2">{r.overrideStatus ?? r.status ?? "—"}</td>
                    <td className="px-3 py-2">{r.startDate ? new Date(r.startDate).toLocaleDateString() : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      <Dialog open={show} onOpenChange={setShow}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader><DialogTitle>Create Deposit</DialogTitle></DialogHeader>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-sm">PID
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.pid}
                onChange={(e) => setForm({ ...form, pid: e.target.value })} />
            </label>
            <label className="text-sm">Patient Name
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.patientName}
                onChange={(e) => setForm({ ...form, patientName: e.target.value })} />
            </label>
            <label className="text-sm">Telephone
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.telephone}
                onChange={(e) => setForm({ ...form, telephone: e.target.value })} />
            </label>
            <label className="text-sm">Amount
              <input type="number" className="mt-1 w-full rounded border px-2 py-1" value={form.currentAmount}
                onChange={(e) => setForm({ ...form, currentAmount: Number(e.target.value) })} />
            </label>
            <label className="text-sm">Payment Type
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.paymentType}
                onChange={(e) => setForm({ ...form, paymentType: e.target.value })} />
            </label>
            <label className="text-sm">TIN Number
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.tinNumber}
                onChange={(e) => setForm({ ...form, tinNumber: e.target.value })} />
            </label>
            <label className="col-span-2 text-sm">Remark
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.remark}
                onChange={(e) => setForm({ ...form, remark: e.target.value })} />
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