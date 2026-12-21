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
import { usePayments, usePatientPaymentDetail } from "../../hooks/queries/useFinancial";
import { useCreatePaymentLine, useApprovePayment } from "../../hooks/mutations/useFinancialMutations";

export default function Payment() {
  const [filters, setFilters] = useState({
    patientName: "", date: "", feeType: "", page: 1, limit: 10,
  });
  const { data, isLoading } = usePayments(filters);
  const createPayment = useCreatePaymentLine();
  const approvePayment = useApprovePayment();

  const rows: any[] = data?.data ?? (Array.isArray(data) ? data : []);

  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({
    pid: "", patientName: "", phone: "", feeId: "", quantity: 1,
    price: 0, additionalPayment: 0, discountPayment: 0,
    provider: "", paymentType: "", tinNumber: "",
  });

  const [selectedPid, setSelectedPid] = useState<string | null>(null);
  const { data: detail, isLoading: detailLoading } = usePatientPaymentDetail(selectedPid ?? undefined);

  const [approveTarget, setApproveTarget] = useState<any>(null);
  const [approveForm, setApproveForm] = useState({ tinNumber: "", paymentType: "" });

  const saveCreate = () => {
    if (!form.pid || !form.patientName || !form.price) {
      return toast.error("PID, Patient Name and Price are required");
    }
    createPayment.mutate(form, {
      onSuccess: () => {
        toast.success("Payment line created");
        setShowCreate(false);
        setForm({
          pid: "", patientName: "", phone: "", feeId: "", quantity: 1,
          price: 0, additionalPayment: 0, discountPayment: 0,
          provider: "", paymentType: "", tinNumber: "",
        });
      },
    });
  };

  const saveApprove = () => {
    if (!approveTarget) return;
    approvePayment.mutate(
      { id: approveTarget.id, data: approveForm },
      { onSuccess: () => { toast.success("Payment approved"); setApproveTarget(null); } },
    );
  };

  return (
    <div className="space-y-4 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Payment</h1>
        <Button onClick={() => setShowCreate(true)}>+ New Payment</Button>
      </div>

      <div className="flex flex-wrap gap-2">
        <input className="rounded border px-3 py-1.5 text-sm" placeholder="Patient Name"
          value={filters.patientName}
          onChange={(e) => setFilters({ ...filters, patientName: e.target.value, page: 1 })} />
        <input type="date" className="rounded border px-3 py-1.5 text-sm"
          value={filters.date}
          onChange={(e) => setFilters({ ...filters, date: e.target.value, page: 1 })} />
        <input className="rounded border px-3 py-1.5 text-sm" placeholder="Fee Type"
          value={filters.feeType}
          onChange={(e) => setFilters({ ...filters, feeType: e.target.value, page: 1 })} />
      </div>

      {isLoading && <Skeleton className="h-64" />}
      {!isLoading && rows.length === 0 && (
        <EmptyState title="No payments" description="No payment records found." />
      )}

      {!isLoading && rows.length > 0 && (
        <Card>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead className="bg-gray-100 text-left">
                <tr>
                  <th className="px-3 py-2">PID</th>
                  <th className="px-3 py-2">Patient</th>
                  <th className="px-3 py-2">Phone</th>
                  <th className="px-3 py-2">Not Paid</th>
                  <th className="px-3 py-2">Paid</th>
                  <th className="px-3 py-2">Remaining</th>
                  <th className="px-3 py-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r: any) => (
                  <tr key={r.pid} className="border-t hover:bg-gray-50">
                    <td className="px-3 py-2">{r.pid}</td>
                    <td className="px-3 py-2">{r.patient}</td>
                    <td className="px-3 py-2">{r.phone || "—"}</td>
                    <td className="px-3 py-2">{r.notPaid}</td>
                    <td className="px-3 py-2">{r.paid}</td>
                    <td className="px-3 py-2">{r.remainingPrice}</td>
                    <td className="px-3 py-2 text-right">
                      <Button size="sm" variant="outline" onClick={() => setSelectedPid(r.pid)}>
                        View Details
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      <Dialog open={!!selectedPid} onOpenChange={(o) => !o && setSelectedPid(null)}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader><DialogTitle>Payment Detail — {selectedPid}</DialogTitle></DialogHeader>
          {detailLoading && <Skeleton className="h-32" />}
          {detail && (
            <div className="space-y-4">
              <div className="rounded border p-3 text-sm">
                <div className="font-medium">{detail.patient?.patientName}</div>
                <div className="text-xs text-gray-500">{detail.patient?.phone}</div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm md:grid-cols-4">
                <div className="rounded bg-gray-50 p-2">Total: {detail.summary?.totalPrice}</div>
                <div className="rounded bg-gray-50 p-2">Discount: {detail.summary?.totalDiscountPrice}</div>
                <div className="rounded bg-gray-50 p-2">Additional: {detail.summary?.totalAdditionalPrice}</div>
                <div className="rounded bg-gray-50 p-2 font-semibold">Net: {detail.summary?.totalNetPrice}</div>
              </div>
              <div className="max-h-64 overflow-y-auto">
                <table className="w-full text-xs">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-2 py-1 text-left">Fee</th>
                      <th className="px-2 py-1 text-left">Qty</th>
                      <th className="px-2 py-1 text-left">Price</th>
                      <th className="px-2 py-1 text-left">Net</th>
                      <th className="px-2 py-1 text-left">Status</th>
                      <th className="px-2 py-1 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...(detail.unpaid ?? []), ...(detail.paid ?? [])].map((l: any) => (
                      <tr key={l.id} className="border-t">
                        <td className="px-2 py-1">{l.fee?.name ?? "—"}</td>
                        <td className="px-2 py-1">{l.quantity}</td>
                        <td className="px-2 py-1">{l.price}</td>
                        <td className="px-2 py-1">{l.netPrice}</td>
                        <td className="px-2 py-1">
                          <Badge variant={l.status === "Paid" ? "default" : "secondary"}>{l.status}</Badge>
                        </td>
                        <td className="px-2 py-1 text-right">
                          {l.status !== "Paid" && (
                            <Button size="sm" onClick={() => {
                              setApproveTarget(l);
                              setApproveForm({ tinNumber: "", paymentType: "" });
                            }}>Approve</Button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={!!approveTarget} onOpenChange={(o) => !o && setApproveTarget(null)}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader><DialogTitle>Approve Payment</DialogTitle></DialogHeader>
          <div className="space-y-2">
            <label className="block text-sm">TIN Number
              <input className="mt-1 w-full rounded border px-2 py-1" value={approveForm.tinNumber}
                onChange={(e) => setApproveForm({ ...approveForm, tinNumber: e.target.value })} />
            </label>
            <label className="block text-sm">Payment Type
              <input className="mt-1 w-full rounded border px-2 py-1" value={approveForm.paymentType}
                onChange={(e) => setApproveForm({ ...approveForm, paymentType: e.target.value })} />
            </label>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setApproveTarget(null)}>Cancel</Button>
            <Button onClick={saveApprove} disabled={approvePayment.isPending}>Approve</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader><DialogTitle>New Payment Line</DialogTitle></DialogHeader>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-sm">PID
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.pid}
                onChange={(e) => setForm({ ...form, pid: e.target.value })} />
            </label>
            <label className="text-sm">Patient Name
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.patientName}
                onChange={(e) => setForm({ ...form, patientName: e.target.value })} />
            </label>
            <label className="text-sm">Phone
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </label>
            <label className="text-sm">Fee ID
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.feeId}
                onChange={(e) => setForm({ ...form, feeId: e.target.value })} />
            </label>
            <label className="text-sm">Price
              <input type="number" className="mt-1 w-full rounded border px-2 py-1" value={form.price}
                onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
            </label>
            <label className="text-sm">Quantity
              <input type="number" className="mt-1 w-full rounded border px-2 py-1" value={form.quantity}
                onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })} />
            </label>
            <label className="text-sm">Additional Payment
              <input type="number" className="mt-1 w-full rounded border px-2 py-1" value={form.additionalPayment}
                onChange={(e) => setForm({ ...form, additionalPayment: Number(e.target.value) })} />
            </label>
            <label className="text-sm">Discount Payment
              <input type="number" className="mt-1 w-full rounded border px-2 py-1" value={form.discountPayment}
                onChange={(e) => setForm({ ...form, discountPayment: Number(e.target.value) })} />
            </label>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreate(false)}>Cancel</Button>
            <Button onClick={saveCreate} disabled={createPayment.isPending}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}