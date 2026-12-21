import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, RefreshCw, Plus, MoreVertical, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../../components/ui/dialog";
import { toast } from "sonner";
import api from "../../api/axiosClient";

export default function Wards() {
  const qc = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", storeName: "", remark: "", status: "Active" });

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["wards"],
    queryFn: async () => (await api.get("/settings/wards")).data.data,
  });

  const createMutation = useMutation({
    mutationFn: () => api.post("/settings/wards", formData),
    onSuccess: () => {
      toast.success("Ward created");
      setIsModalOpen(false);
      qc.invalidateQueries({ queryKey: ["wards"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/settings/wards/${id}`),
    onSuccess: () => {
      toast.success("Deleted");
      qc.invalidateQueries({ queryKey: ["wards"] });
      setActiveMenu(null);
    },
  });

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="flex justify-between items-center p-4 bg-[#e2ebf2] border-b border-slate-300">
        <h1 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <span className="text-green-600">✓</span> Wards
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
              <th className="px-4 py-3">Store Name</th>
              <th className="px-4 py-3">Remark</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan={6} className="p-4 text-center">Loading...</td></tr>}
            {data?.map((w: any) => (
              <tr key={w.id} className="border-b hover:bg-gray-50 relative">
                <td className="px-4 py-3"><input type="checkbox" /></td>
                <td className="px-4 py-3">
                  <button onClick={() => setActiveMenu(activeMenu === w.id ? null : w.id)} className="p-1 hover:bg-gray-200 rounded">
                    <MoreVertical className="h-4 w-4 text-gray-500" />
                  </button>
                  {activeMenu === w.id && (
                    <div className="absolute left-10 top-10 z-20 w-32 bg-white border rounded-md shadow-lg py-1">
                      <button onClick={() => deleteMutation.mutate(w.id)} className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600 flex items-center gap-2">
                        <Trash2 className="h-4 w-4" /> Delete
                      </button>
                    </div>
                  )}
                </td>
                <td className="px-4 py-3">
                  {/* 🔥 Clickable Link to Details */}
                  <Link to={`/settings/wards/${w.id}`} className="text-blue-600 font-medium hover:underline">
                    {w.name}
                  </Link>
                </td>
                <td className="px-4 py-3">{w.storeName}</td>
                <td className="px-4 py-3">{w.remark}</td>
                <td className="px-4 py-3">{w.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-lg p-6">
          <DialogHeader>
            <DialogTitle className="text-xl font-normal flex items-center gap-2"><span>+</span> New Ward</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="relative"><label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Name *</label><Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="border-0 border-b rounded-none" /></div>
            <div className="relative"><label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Search store</label><Input value={formData.storeName} onChange={(e) => setFormData({...formData, storeName: e.target.value})} className="border-0 border-b rounded-none" /></div>
            <div className="relative"><label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Remark *</label><textarea value={formData.remark} onChange={(e) => setFormData({...formData, remark: e.target.value})} className="w-full border-0 border-b border-gray-400 p-1 text-sm outline-none bg-transparent resize-none h-20" /></div>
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