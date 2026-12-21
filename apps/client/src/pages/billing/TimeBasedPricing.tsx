import { useState } from "react";
import { toast } from "sonner";
import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Skeleton } from "../../components/primitives/Skeleton";
import { EmptyState } from "../../components/primitives/EmptyState";
import {
  Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle,
} from "../../components/ui/dialog";
import { useTimeBasedPricing } from "../../hooks/queries/useFinancial";
import { useCreateTimeBasedPricing, useUpdateTimeBasedPricing } from "../../hooks/mutations/useFinancialMutations";

export default function TimeBasedPricing() {
  const { data, isLoading } = useTimeBasedPricing();
  const create = useCreateTimeBasedPricing();
  const update = useUpdateTimeBasedPricing();
  const rows: any[] = Array.isArray(data) ? data : (data as any)?.data ?? [];

  const [show, setShow] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({
    title: "", adjustmentType: "", startTime: "", endTime: "", priceColumn: "price", description: "",
  });

  const openCreate = () => {
    setEditing(null);
    setForm({ title: "", adjustmentType: "", startTime: "", endTime: "", priceColumn: "price", description: "" });
    setShow(true);
  };

  const openEdit = (r: any) => {
    setEditing(r);
    setForm({
      title: r.title ?? "",
      adjustmentType: r.adjustmentType ?? "",
      startTime: r.startTime ? r.startTime.slice(0, 16) : "",
      endTime: r.endTime ? r.endTime.slice(0, 16) : "",
      priceColumn: r.priceColumn ?? "price",
      description: r.description ?? "",
    });
    setShow(true);
  };

  const save = () => {
    if (!form.title || !form.adjustmentType || !form.startTime || !form.endTime) {
      return toast.error("Title, Adjustment Type, Start and End times are required");
    }
    if (editing) update.mutate({ id: editing.id, data: form }, { onSuccess: () => setShow(false) });
    else create.mutate(form, { onSuccess: () => setShow(false) });
  };

  return (
    <div className="space-y-4 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Time Based Pricing</h1>
        <Button onClick={openCreate}>+ New Pricing</Button>
      </div>

      {isLoading && <Skeleton className="h-64" />}
      {!isLoading && rows.length === 0 && (
        <EmptyState title="No pricing rules" description="Create your first time-based pricing rule." />
      )}

      {!isLoading && rows.length > 0 && (
        <Card>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead className="bg-gray-100 text-left">
                <tr>
                  <th className="px-3 py-2">Title</th>
                  <th className="px-3 py-2">Adjustment</th>
                  <th className="px-3 py-2">Start</th>
                  <th className="px-3 py-2">End</th>
                  <th className="px-3 py-2">Price Column</th>
                  <th className="px-3 py-2">Description</th>
                  <th className="px-3 py-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r: any) => (
                  <tr key={r.id} className="border-t hover:bg-gray-50">
                    <td className="px-3 py-2">{r.title}</td>
                    <td className="px-3 py-2">{r.adjustmentType}</td>
                    <td className="px-3 py-2">{r.startTime ? new Date(r.startTime).toLocaleString() : "—"}</td>
                    <td className="px-3 py-2">{r.endTime ? new Date(r.endTime).toLocaleString() : "—"}</td>
                    <td className="px-3 py-2">{r.priceColumn ?? "price"}</td>
                    <td className="px-3 py-2">{r.description ?? "—"}</td>
                    <td className="px-3 py-2 text-right">
                      <button className="text-blue-600" onClick={() => openEdit(r)}>Edit</button>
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
            <DialogTitle>{editing ? "Edit Time Based Pricing" : "Create Time Based Pricing"}</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-3">
            <label className="col-span-2 text-sm">Title
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </label>
            <label className="text-sm">Adjustment Type
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.adjustmentType}
                onChange={(e) => setForm({ ...form, adjustmentType: e.target.value })} />
            </label>
            <label className="text-sm">Price Column
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.priceColumn}
                onChange={(e) => setForm({ ...form, priceColumn: e.target.value })} />
            </label>
            <label className="text-sm">Start Time
              <input type="datetime-local" className="mt-1 w-full rounded border px-2 py-1" value={form.startTime}
                onChange={(e) => setForm({ ...form, startTime: e.target.value })} />
            </label>
            <label className="text-sm">End Time
              <input type="datetime-local" className="mt-1 w-full rounded border px-2 py-1" value={form.endTime}
                onChange={(e) => setForm({ ...form, endTime: e.target.value })} />
            </label>
            <label className="col-span-2 text-sm">Description
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })} />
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