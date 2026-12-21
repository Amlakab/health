import { useState } from "react";
import { toast } from "sonner";
import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Skeleton } from "../../components/primitives/Skeleton";
import { EmptyState } from "../../components/primitives/EmptyState";
import {
  Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle,
} from "../../components/ui/dialog";
import { useDepositSettings } from "../../hooks/queries/useFinancial";
import { useCreateDepositSetting, useUpdateDepositSetting } from "../../hooks/mutations/useFinancialMutations";

export default function DepositSetting() {
  const { data, isLoading } = useDepositSettings();
  const create = useCreateDepositSetting();
  const update = useUpdateDepositSetting();
  const rows: any[] = Array.isArray(data) ? data : (data as any)?.data ?? [];

  const [show, setShow] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({ settingName: "", minBlockLimit: 0, warningLimit: 0 });

  const openCreate = () => {
    setEditing(null);
    setForm({ settingName: "", minBlockLimit: 0, warningLimit: 0 });
    setShow(true);
  };

  const openEdit = (r: any) => {
    setEditing(r);
    setForm({
      settingName: r.settingName ?? "",
      minBlockLimit: r.minBlockLimit ?? 0,
      warningLimit: r.warningLimit ?? 0,
    });
    setShow(true);
  };

  const save = () => {
    if (!form.settingName) return toast.error("Setting name required");
    if (editing) update.mutate({ id: editing.id, data: form }, { onSuccess: () => setShow(false) });
    else create.mutate(form, { onSuccess: () => setShow(false) });
  };

  return (
    <div className="space-y-4 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Deposit Setting</h1>
        <Button onClick={openCreate}>+ New Setting</Button>
      </div>

      {isLoading && <Skeleton className="h-64" />}
      {!isLoading && rows.length === 0 && (
        <EmptyState title="No deposit settings" description="Create your first setting." />
      )}

      {!isLoading && rows.length > 0 && (
        <Card>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead className="bg-gray-100 text-left">
                <tr>
                  <th className="px-3 py-2">Setting Name</th>
                  <th className="px-3 py-2">Min Block Limit</th>
                  <th className="px-3 py-2">Warning Limit</th>
                  <th className="px-3 py-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r: any) => (
                  <tr key={r.id} className="border-t hover:bg-gray-50">
                    <td className="px-3 py-2">{r.settingName}</td>
                    <td className="px-3 py-2">{r.minBlockLimit ?? "—"}</td>
                    <td className="px-3 py-2">{r.warningLimit ?? "—"}</td>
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
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Deposit Setting" : "Create Deposit Setting"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <label className="block text-sm">Setting Name
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.settingName}
                onChange={(e) => setForm({ ...form, settingName: e.target.value })} />
            </label>
            <label className="block text-sm">Minimum Block Limit
              <input type="number" className="mt-1 w-full rounded border px-2 py-1" value={form.minBlockLimit}
                onChange={(e) => setForm({ ...form, minBlockLimit: Number(e.target.value) })} />
            </label>
            <label className="block text-sm">Warning Limit
              <input type="number" className="mt-1 w-full rounded border px-2 py-1" value={form.warningLimit}
                onChange={(e) => setForm({ ...form, warningLimit: Number(e.target.value) })} />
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