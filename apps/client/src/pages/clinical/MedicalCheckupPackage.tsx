import { useState } from "react";
import { toast } from "sonner";
import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Skeleton } from "../../components/primitives/Skeleton";
import { EmptyState } from "../../components/primitives/EmptyState";
import {
  Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle,
} from "../../components/ui/dialog";
import { useMedicalCheckupPackages } from "../../hooks/queries/useFinancial";
import { useCreateMedicalCheckupPackage } from "../../hooks/mutations/useFinancialMutations";

export default function MedicalCheckupPackage() {
  const { data, isLoading } = useMedicalCheckupPackages();
  const create = useCreateMedicalCheckupPackage();
  const rows: any[] = Array.isArray(data) ? data : (data as any)?.data ?? [];

  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ name: "", price: 0 });

  const save = () => {
    if (!form.name) return toast.error("Name required");
    create.mutate(form, {
      onSuccess: () => {
        setShow(false);
        setForm({ name: "", price: 0 });
      },
    });
  };

  return (
    <div className="space-y-4 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Medical Checkup Package</h1>
        <Button onClick={() => setShow(true)}>+ New Package</Button>
      </div>

      {isLoading && <Skeleton className="h-64" />}
      {!isLoading && rows.length === 0 && (
        <EmptyState title="No packages" description="Create your first checkup package." />
      )}

      {!isLoading && rows.length > 0 && (
        <Card>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead className="bg-gray-100 text-left">
                <tr>
                  <th className="px-3 py-2">Name</th>
                  <th className="px-3 py-2">Price</th>
                  <th className="px-3 py-2">Created</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r: any) => (
                  <tr key={r.id} className="border-t hover:bg-gray-50">
                    <td className="px-3 py-2">{r.name}</td>
                    <td className="px-3 py-2">{r.price}</td>
                    <td className="px-3 py-2">{r.createdAt ? new Date(r.createdAt).toLocaleDateString() : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      <Dialog open={show} onOpenChange={setShow}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader><DialogTitle>Create Medical Checkup Package</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <label className="block text-sm">Name
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </label>
            <label className="block text-sm">Price
              <input type="number" className="mt-1 w-full rounded border px-2 py-1" value={form.price}
                onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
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