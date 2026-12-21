import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, RefreshCw, Plus, MoreVertical, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../../components/ui/dialog";
import { toast } from "sonner";
import api from "../../api/axiosClient";

export default function Procedures() {
  const qc = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "", procedureType: "", needsConsent: false, procedureFor: "",
    priceAll: "", priceInpatient: "", priceOutpatient: "", priceEmergency: "",
  });

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["procedures"],
    queryFn: async () => (await api.get("/settings/procedures")).data.data,
  });

    const createMutation = useMutation({
    mutationFn: () => api.post("/settings/procedures", {
      name: formData.name,
      procedureType: formData.procedureType,
      needsConsent: formData.needsConsent,
      procedureFor: formData.procedureFor,
      // 🔥 Convert strings to numbers (or default to 0 if empty)
      priceAll: parseFloat(formData.priceAll) || 0,
      priceInpatient: parseFloat(formData.priceInpatient) || 0,
      priceOutpatient: parseFloat(formData.priceOutpatient) || 0,
      priceEmergency: parseFloat(formData.priceEmergency) || 0,
    }),
    onSuccess: () => {
      toast.success("Procedure created");
      setIsModalOpen(false);
      qc.invalidateQueries({ queryKey: ["procedures"] });
    },
    onError: () => toast.error("Failed to create"),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/settings/procedures/${id}`),
    onSuccess: () => {
      toast.success("Deleted");
      qc.invalidateQueries({ queryKey: ["procedures"] });
      setActiveMenu(null);
    },
  });

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="flex justify-between items-center p-4 bg-[#e2ebf2] border-b border-slate-300">
        <h1 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <span className="text-green-600">✓</span> Procedures
        </h1>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon"><ArrowLeft className="h-5 w-5" /></Button>
          <Button variant="ghost" size="icon" onClick={() => refetch()}><RefreshCw className="h-5 w-5" /></Button>
          <Button variant="ghost" size="icon" onClick={() => setIsModalOpen(true)}><Plus className="h-5 w-5" /></Button>
        </div>
      </div>

      <div className="flex-1 overflow-auto bg-white m-4 border rounded-sm shadow-sm">
        <table className="w-full text-sm text-slate-700">
          <thead className="bg-[#e8ecf1] border-b text-left text-gray-600">
            <tr>
              <th className="px-4 py-3 w-10"><input type="checkbox" /></th>
              <th className="px-4 py-3 w-10"></th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Procedure Type</th>
              <th className="px-4 py-3">Needs Consent</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Price</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan={7} className="p-4 text-center">Loading...</td></tr>}
            {data?.map((p: any) => (
              <tr key={p.id} className="border-b hover:bg-gray-50 relative">
                <td className="px-4 py-3"><input type="checkbox" /></td>
                <td className="px-4 py-3">
                  <button onClick={() => setActiveMenu(activeMenu === p.id ? null : p.id)} className="p-1 hover:bg-gray-200 rounded">
                    <MoreVertical className="h-4 w-4 text-gray-500" />
                  </button>
                  {activeMenu === p.id && (
                    <div className="absolute left-10 top-10 z-20 w-32 bg-white border rounded-md shadow-lg py-1">
                      <button onClick={() => deleteMutation.mutate(p.id)} className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600 flex items-center gap-2">
                        <Trash2 className="h-4 w-4" /> Delete
                      </button>
                    </div>
                  )}
                </td>
                <td className="px-4 py-3">
                  <Link to={`/settings/procedures/${p.id}`} className="text-blue-600 font-medium hover:underline">
                    {p.name}
                  </Link>
                </td>
                <td className="px-4 py-3">{p.procedureType}</td>
                <td className="px-4 py-3">{p.needsConsent ? "true" : "false"}</td>
                <td className="px-4 py-3">{p.status}</td>
                <td className="px-4 py-3">{p.priceAll}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-2xl p-6">
          <DialogHeader>
            <DialogTitle className="text-xl font-normal flex items-center gap-2"><span>+</span> New Procedure</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-6 mt-4">
            <div className="relative col-span-2">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Procedure type</label>
              <select value={formData.procedureType} onChange={(e) => setFormData({...formData, procedureType: e.target.value})} className="w-full border-0 border-b border-gray-400 p-2 pt-3 outline-none bg-transparent">
                <option value="">Select Type</option>
                <option value="Surgical">Surgical</option>
                <option value="Contraceptive">Contraceptive</option>
                <option value="Minor">Minor</option>
              </select>
            </div>
            <div className="relative col-span-2">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Name *</label>
              <Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="border-0 border-b rounded-none" />
            </div>
            <div className="flex items-center gap-3 col-span-2">
              <span className="text-sm font-medium">Needs consent form?</span>
              <input type="checkbox" checked={formData.needsConsent} onChange={(e) => setFormData({...formData, needsConsent: e.target.checked})} className="h-5 w-10 rounded-full appearance-none bg-gray-300 checked:bg-blue-600 relative cursor-pointer before:content-[''] before:absolute before:h-4 before:w-4 before:bg-white before:rounded-full before:top-0.5 before:left-0.5 checked:before:translate-x-5 before:transition-transform" />
            </div>
            <div className="relative col-span-2">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Procedure For *</label>
              <Input value={formData.procedureFor} onChange={(e) => setFormData({...formData, procedureFor: e.target.value})} className="border-0 border-b rounded-none" />
            </div>
            <div className="col-span-2 text-sm font-medium mt-2">Prices</div>
            <div className="relative">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">All *</label>
              <Input type="number" value={formData.priceAll} onChange={(e) => setFormData({...formData, priceAll: e.target.value})} className="border-0 border-b rounded-none" />
            </div>
            <div className="relative">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Inpatient *</label>
              <Input type="number" value={formData.priceInpatient} onChange={(e) => setFormData({...formData, priceInpatient: e.target.value})} className="border-0 border-b rounded-none" />
            </div>
            <div className="relative">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Outpatient *</label>
              <Input type="number" value={formData.priceOutpatient} onChange={(e) => setFormData({...formData, priceOutpatient: e.target.value})} className="border-0 border-b rounded-none" />
            </div>
            <div className="relative">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Emergency *</label>
              <Input type="number" value={formData.priceEmergency} onChange={(e) => setFormData({...formData, priceEmergency: e.target.value})} className="border-0 border-b rounded-none" />
            </div>
          </div>
          <DialogFooter className="flex justify-start gap-4 pt-6">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button variant="ghost" className="text-blue-600" onClick={() => createMutation.mutate()}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}