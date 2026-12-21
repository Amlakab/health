import { useState } from "react";
import { toast } from "sonner";
import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { EmptyState } from "../../components/primitives/EmptyState";
import { useBedStatus } from "../../hooks/queries/useBedManagement";
import { useCreateAdmission } from "../../hooks/mutations/useBedMutations";
import {
  Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle,
} from "../../components/ui/dialog";

export default function AdmissionForm() {
  const { data: statusData } = useBedStatus();
  const create = useCreateAdmission();

  const [show, setShow] = useState(false);
  const [form, setForm] = useState({
    patientId: "", admittingPhysicianId: "", wardId: "", bedId: "",
    diagnosis: "", reason: "", urgency: "", patientCondition: "",
    admissionType: "", expectedDischarge: "",
  });

  const wards: any[] = (statusData as any)?.wards ?? [];

  const save = () => {
    if (!form.patientId || !form.wardId || !form.bedId) {
      return toast.error("Patient, Ward, and Bed are required");
    }
    create.mutate(form, {
      onSuccess: () => {
        setShow(false);
        setForm({
          patientId: "", admittingPhysicianId: "", wardId: "", bedId: "",
          diagnosis: "", reason: "", urgency: "", patientCondition: "",
          admissionType: "", expectedDischarge: "",
        });
      },
    });
  };

  return (
    <div className="space-y-4 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Admission Form</h1>
        <Button onClick={() => setShow(true)}>+ New Admission</Button>
      </div>

      {/* Optional: show bed status counters */}
      {statusData && (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
          <div className="rounded bg-gray-50 p-3 text-sm">Total: {(statusData as any).counters?.total}</div>
          <div className="rounded bg-gray-50 p-3 text-sm">Free: {(statusData as any).counters?.free}</div>
          <div className="rounded bg-gray-50 p-3 text-sm">Taken: {(statusData as any).counters?.taken}</div>
          <div className="rounded bg-gray-50 p-3 text-sm">Maintenance: {(statusData as any).counters?.maintenance}</div>
          <div className="rounded bg-gray-50 p-3 text-sm">Inactive: {(statusData as any).counters?.inactive}</div>
        </div>
      )}

      <EmptyState
        title="No admission form data loaded"
        description="Click + New Admission to fill out a form."
      />

      <Dialog open={show} onOpenChange={setShow}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader><DialogTitle>New Admission</DialogTitle></DialogHeader>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-sm">Patient ID
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.patientId}
                onChange={(e) => setForm({ ...form, patientId: e.target.value })} />
            </label>
            <label className="text-sm">Admitting Physician ID
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.admittingPhysicianId}
                onChange={(e) => setForm({ ...form, admittingPhysicianId: e.target.value })} />
            </label>
            <label className="text-sm">Ward
              <select className="mt-1 w-full rounded border px-2 py-1" value={form.wardId}
                onChange={(e) => setForm({ ...form, wardId: e.target.value })}>
                <option value="">Select ward…</option>
                {wards.map((w: any) => (
                  <option key={w.id} value={w.id}>{w.name}</option>
                ))}
              </select>
            </label>
            <label className="text-sm">Bed ID
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.bedId}
                onChange={(e) => setForm({ ...form, bedId: e.target.value })} />
            </label>
            <label className="col-span-2 text-sm">Diagnosis
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.diagnosis}
                onChange={(e) => setForm({ ...form, diagnosis: e.target.value })} />
            </label>
            <label className="text-sm">Reason
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.reason}
                onChange={(e) => setForm({ ...form, reason: e.target.value })} />
            </label>
            <label className="text-sm">Urgency
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.urgency}
                onChange={(e) => setForm({ ...form, urgency: e.target.value })} />
            </label>
            <label className="text-sm">Patient Condition
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.patientCondition}
                onChange={(e) => setForm({ ...form, patientCondition: e.target.value })} />
            </label>
            <label className="text-sm">Admission Type
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.admissionType}
                onChange={(e) => setForm({ ...form, admissionType: e.target.value })} />
            </label>
            <label className="col-span-2 text-sm">Expected Discharge
              <input type="date" className="mt-1 w-full rounded border px-2 py-1" value={form.expectedDischarge}
                onChange={(e) => setForm({ ...form, expectedDischarge: e.target.value })} />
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