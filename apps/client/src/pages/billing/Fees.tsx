import { useState } from "react";
import { toast } from "sonner";
import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Skeleton } from "../../components/primitives/Skeleton";
import { EmptyState } from "../../components/primitives/EmptyState";
import {
  Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle,
} from "../../components/ui/dialog";
import { useFees } from "../../hooks/queries/useFinancial";
import {
  useCreateFee, useUpdateFee, useDeleteFee,
} from "../../hooks/mutations/useFinancialMutations";

export default function Fees() {
  const [search, setSearch] = useState("");
  const [feeType, setFeeType] = useState("");
  const { data, isLoading } = useFees({ search, feeType });
  const create = useCreateFee();
  const update = useUpdateFee();
  const remove = useDeleteFee();

  const fees: any[] = Array.isArray(data) ? data : (data as any)?.data ?? [];

  const [show, setShow] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({
    name: "",
    price: 0,
    feeType: "",
    paymentSeason: "NORMAL",
    vatStatus: "NO_VAT",
    patientType: "All",
    serviceType: "",
    itemCode: "",
  });

  const openCreate = () => {
    setEditing(null);
    setForm({
      name: "",
      price: 0,
      feeType: "",
      paymentSeason: "NORMAL",
      vatStatus: "NO_VAT",
      patientType: "All",
      serviceType: "",
      itemCode: "",
    });
    setShow(true);
  };

  const openEdit = (fee: any) => {
    setEditing(fee);
    setForm({ ...form, ...fee });
    setShow(true);
  };

  const save = () => {
    if (!form.name || !form.feeType) return toast.error("Name and Fee Type are required");
    if (editing) {
      update.mutate({ id: editing.id, data: form }, { onSuccess: () => setShow(false) });
    } else {
      create.mutate(form, { onSuccess: () => setShow(false) });
    }
  };

  const del = (fee: any) => {
    if (!confirm(`Delete fee "${fee.name}"?`)) return;
    remove.mutate(fee.id);
  };

  return (
    <div className="space-y-4 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Fees</h1>
        <Button onClick={openCreate}>+ New Fee</Button>
      </div>

      <div className="flex gap-2">
        <input
          className="flex-1 rounded border px-3 py-1.5 text-sm"
          placeholder="Search Text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="rounded border px-3 py-1.5 text-sm"
          value={feeType}
          onChange={(e) => setFeeType(e.target.value)}
        >
          <option value="">All Fee Types</option>
          <option value="LAB">LAB</option>
          <option value="DRUG">DRUG</option>
          <option value="SERVICE">SERVICE</option>
          <option value="CONSULTATION">CONSULTATION</option>
        </select>
      </div>

      {isLoading && <Skeleton className="h-64" />}
      {!isLoading && fees.length === 0 && (
        <EmptyState title="No fees" description="Create your first fee." />
      )}

      {!isLoading && fees.length > 0 && (
        <Card>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead className="bg-gray-100 text-left">
                <tr>
                  <th className="px-3 py-2">Name</th>
                  <th className="px-3 py-2">Fee Type</th>
                  <th className="px-3 py-2">Price</th>
                  <th className="px-3 py-2">VAT</th>
                  <th className="px-3 py-2">Patient Type</th>
                  <th className="px-3 py-2">Item Code</th>
                  <th className="px-3 py-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {fees.map((fee: any) => (
                  <tr key={fee.id} className="border-t hover:bg-gray-50">
                    <td className="px-3 py-2">{fee.name}</td>
                    <td className="px-3 py-2">{fee.feeType}</td>
                    <td className="px-3 py-2">{fee.price}</td>
                    <td className="px-3 py-2">{fee.vatStatus}</td>
                    <td className="px-3 py-2">{fee.patientType}</td>
                    <td className="px-3 py-2">{fee.itemCode || "—"}</td>
                    <td className="px-3 py-2 text-right space-x-2">
                      <button className="text-blue-600" onClick={() => openEdit(fee)}>Edit</button>
                      <button className="text-red-600" onClick={() => del(fee)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      <Dialog open={show} onOpenChange={setShow}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Fee" : "Create Fee"}</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-3">
            <label className="col-span-2 text-sm">
              Name
              <input
                className="mt-1 w-full rounded border px-2 py-1"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </label>
            <label className="text-sm">
              Price
              <input
                type="number"
                className="mt-1 w-full rounded border px-2 py-1"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
              />
            </label>
            <label className="text-sm">
              Fee Type
              <input
                className="mt-1 w-full rounded border px-2 py-1"
                value={form.feeType}
                onChange={(e) => setForm({ ...form, feeType: e.target.value })}
              />
            </label>
            <label className="text-sm">
              VAT
              <select
                className="mt-1 w-full rounded border px-2 py-1"
                value={form.vatStatus}
                onChange={(e) => setForm({ ...form, vatStatus: e.target.value })}
              >
                <option value="NO_VAT">NO_VAT</option>
                <option value="VAT">VAT</option>
              </select>
            </label>
            <label className="text-sm">
              Patient Type
              <input
                className="mt-1 w-full rounded border px-2 py-1"
                value={form.patientType}
                onChange={(e) => setForm({ ...form, patientType: e.target.value })}
              />
            </label>
            <label className="col-span-2 text-sm">
              Item Code
              <input
                className="mt-1 w-full rounded border px-2 py-1"
                value={form.itemCode}
                onChange={(e) => setForm({ ...form, itemCode: e.target.value })}
              />
            </label>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShow(false)}>Cancel</Button>
            <Button onClick={save} disabled={create.isPending || update.isPending}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}