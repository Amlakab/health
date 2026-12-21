import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, RefreshCw, Plus, MoreVertical, Trash2 } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../../components/ui/dialog";
import { toast } from "sonner";
import api from "../../api/axiosClient";

export default function Vaccines() {
  const qc = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [formData, setFormData] = useState({ vaccineType: "", name: "", minAgeYears: 0, minAgeMonths: 0, minAgeDays: 0, maxAgeYears: 0, maxAgeMonths: 0, maxAgeDays: 0 });

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["vaccines"],
    queryFn: async () => (await api.get("/settings/vaccines")).data.data,
  });

  const createMutation = useMutation({
    mutationFn: () => api.post("/settings/vaccines", formData),
    onSuccess: () => {
      toast.success("Vaccine created");
      setIsModalOpen(false);
      qc.invalidateQueries({ queryKey: ["vaccines"] });
    },
    onError: () => toast.error("Failed to create"),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/settings/vaccines/${id}`),
    onSuccess: () => {
      toast.success("Deleted");
      qc.invalidateQueries({ queryKey: ["vaccines"] });
      setActiveMenu(null);
    },
  });

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="flex justify-between items-center p-4 bg-[#e2ebf2] border-b border-slate-300">
        <h1 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <span className="text-green-600">✓</span> Vaccines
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
              <th className="px-4 py-3">Vaccine Name</th>
              <th className="px-4 py-3">Min Age</th>
              <th className="px-4 py-3">Max Age</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan={6} className="p-4 text-center">Loading...</td></tr>}
            {data?.map((v: any) => (
              <tr key={v.id} className="border-b hover:bg-gray-50 relative">
                <td className="px-4 py-3"><input type="checkbox" /></td>
                <td className="px-4 py-3">
                  <button onClick={() => setActiveMenu(activeMenu === v.id ? null : v.id)} className="p-1 hover:bg-gray-200 rounded">
                    <MoreVertical className="h-4 w-4 text-gray-500" />
                  </button>
                  {activeMenu === v.id && (
                    <div className="absolute left-10 top-10 z-20 w-32 bg-white border rounded-md shadow-lg py-1">
                      <button onClick={() => deleteMutation.mutate(v.id)} className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600 flex items-center gap-2">
                        <Trash2 className="h-4 w-4" /> Delete
                      </button>
                    </div>
                  )}
                </td>
                <td className="px-4 py-3">{v.name}</td>
                <td className="px-4 py-3">{v.minAgeYears}y {v.minAgeMonths}m {v.minAgeDays}d</td>
                <td className="px-4 py-3">{v.maxAgeYears}y {v.maxAgeMonths}m {v.maxAgeDays}d</td>
                <td className="px-4 py-3">{v.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-lg p-6 max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-normal flex items-center gap-2"><span>+</span> New Vaccines</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="relative">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Vaccine Type</label>
              <Input value={formData.vaccineType} onChange={(e) => setFormData({...formData, vaccineType: e.target.value})} className="border-0 border-b rounded-none" />
            </div>
            <div className="relative">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Vaccine Name *</label>
              <Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="border-0 border-b rounded-none" />
            </div>
            
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="col-span-3 text-sm text-gray-500 font-medium">Min Age</div>
              <div className="relative"><label className="text-xs absolute -top-3">Year</label><Input type="number" value={formData.minAgeYears} onChange={(e) => setFormData({...formData, minAgeYears: parseInt(e.target.value) || 0})} className="border-0 border-b rounded-none" /></div>
              <div className="relative"><label className="text-xs absolute -top-3">Month</label><Input type="number" value={formData.minAgeMonths} onChange={(e) => setFormData({...formData, minAgeMonths: parseInt(e.target.value) || 0})} className="border-0 border-b rounded-none" /></div>
              <div className="relative"><label className="text-xs absolute -top-3">Day</label><Input type="number" value={formData.minAgeDays} onChange={(e) => setFormData({...formData, minAgeDays: parseInt(e.target.value) || 0})} className="border-0 border-b rounded-none" /></div>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-4">
              <div className="col-span-3 text-sm text-gray-500 font-medium">Max Age</div>
              <div className="relative"><label className="text-xs absolute -top-3">Year</label><Input type="number" value={formData.maxAgeYears} onChange={(e) => setFormData({...formData, maxAgeYears: parseInt(e.target.value) || 0})} className="border-0 border-b rounded-none" /></div>
              <div className="relative"><label className="text-xs absolute -top-3">Month</label><Input type="number" value={formData.maxAgeMonths} onChange={(e) => setFormData({...formData, maxAgeMonths: parseInt(e.target.value) || 0})} className="border-0 border-b rounded-none" /></div>
              <div className="relative"><label className="text-xs absolute -top-3">Day</label><Input type="number" value={formData.maxAgeDays} onChange={(e) => setFormData({...formData, maxAgeDays: parseInt(e.target.value) || 0})} className="border-0 border-b rounded-none" /></div>
            </div>
          </div>
          <DialogFooter className="flex justify-start gap-4 pt-6">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button variant="ghost" className="text-blue-600" onClick={() => createMutation.mutate()} disabled={!formData.name}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}