import { useState } from "react";
import { toast } from "sonner";
import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Skeleton } from "../../components/primitives/Skeleton";
import { EmptyState } from "../../components/primitives/EmptyState";
import {
  Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle,
} from "../../components/ui/dialog";
import { usePosUsers } from "../../hooks/queries/useFinancial";
import { useCreatePosUser, useUpdatePosUser } from "../../hooks/mutations/useFinancialMutations";

export default function PosUsers() {
  const { data, isLoading } = usePosUsers();
  const create = useCreatePosUser();
  const update = useUpdatePosUser();
  const rows: any[] = Array.isArray(data) ? data : (data as any)?.data ?? [];

  const [show, setShow] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({
    userId: "", posMachineId: "", startDate: "", endDate: "", status: "",
  });

  const openCreate = () => {
    setEditing(null);
    setForm({ userId: "", posMachineId: "", startDate: "", endDate: "", status: "" });
    setShow(true);
  };

  const openEdit = (r: any) => {
    setEditing(r);
    setForm({
      userId: r.userId ?? "",
      posMachineId: r.posMachineId ?? "",
      startDate: r.startDate ? r.startDate.slice(0, 10) : "",
      endDate: r.endDate ? r.endDate.slice(0, 10) : "",
      status: r.status ?? "",
    });
    setShow(true);
  };

  const save = () => {
    if (!form.userId || !form.posMachineId) return toast.error("User ID and POS Machine ID required");
    if (editing) update.mutate({ id: editing.id, data: form }, { onSuccess: () => setShow(false) });
    else create.mutate(form, { onSuccess: () => setShow(false) });
  };

  return (
    <div className="space-y-4 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">POS Users</h1>
        <Button onClick={openCreate}>+ New POS User</Button>
      </div>

      {isLoading && <Skeleton className="h-64" />}
      {!isLoading && rows.length === 0 && (
        <EmptyState title="No POS users" description="Assign a user to a POS machine." />
      )}

      {!isLoading && rows.length > 0 && (
        <Card>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead className="bg-gray-100 text-left">
                <tr>
                  <th className="px-3 py-2">User</th>
                  <th className="px-3 py-2">POS Machine</th>
                  <th className="px-3 py-2">Start</th>
                  <th className="px-3 py-2">End</th>
                  <th className="px-3 py-2">Status</th>
                  <th className="px-3 py-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r: any) => (
                  <tr key={r.id} className="border-t hover:bg-gray-50">
                    <td className="px-3 py-2">{r.userId}</td>
                    <td className="px-3 py-2">{r.posMachineId}</td>
                    <td className="px-3 py-2">{r.startDate?.slice(0, 10) ?? "—"}</td>
                    <td className="px-3 py-2">{r.endDate?.slice(0, 10) ?? "—"}</td>
                    <td className="px-3 py-2">{r.status ?? "—"}</td>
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
            <DialogTitle>{editing ? "Edit POS User" : "Create POS User"}</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-sm">User ID
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.userId} disabled={!!editing}
                onChange={(e) => setForm({ ...form, userId: e.target.value })} />
            </label>
            <label className="text-sm">POS Machine ID
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.posMachineId}
                onChange={(e) => setForm({ ...form, posMachineId: e.target.value })} />
            </label>
            <label className="text-sm">Start Date
              <input type="date" className="mt-1 w-full rounded border px-2 py-1" value={form.startDate}
                onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
            </label>
            <label className="text-sm">End Date
              <input type="date" className="mt-1 w-full rounded border px-2 py-1" value={form.endDate}
                onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
            </label>
            <label className="text-sm">Status
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })} />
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