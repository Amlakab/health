import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Search, RefreshCw, ArrowLeft, Plus, MoreVertical, Edit, Trash2 } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../../components/ui/dialog";
import { toast } from "sonner";
import api from "../../api/axiosClient";

export default function ServiceChargeList() {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  // 1. Fetch data from backend
  const { data: charges, isLoading, refetch } = useQuery({
    queryKey: ["serviceCharges"],
    queryFn: async () => {
      const res = await api.get("/settings/service-charges");
      return res.data.data;
    },
  });

  // 2. Create new item
  const createMutation = useMutation({
    mutationFn: () => api.post("/settings/service-charges", { name, description }),
    onSuccess: () => {
      toast.success("Saved successfully");
      setIsModalOpen(false);
      setName("");
      setDescription("");
      queryClient.invalidateQueries({ queryKey: ["serviceCharges"] });
    },
    onError: (err: any) => toast.error(err.response?.data?.message || "Failed to save"),
  });

  // 3. Delete item
  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/settings/service-charges/${id}`),
    onSuccess: () => {
      toast.success("Deleted");
      queryClient.invalidateQueries({ queryKey: ["serviceCharges"] });
      setActiveMenu(null);
    },
    onError: (err: any) => toast.error("Failed to delete"),
  });

  return (
    <div className="flex flex-col h-full bg-slate-50 relative">
      {/* Header */}
      <div className="flex justify-between items-center p-4 bg-[#e2ebf2] border-b border-slate-300">
        <h1 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <span className="text-green-600">✓</span> Service Charge List
        </h1>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon" className="text-blue-600 hover:bg-blue-100"><ArrowLeft className="h-5 w-5" /></Button>
          <Button variant="ghost" size="icon" className="text-blue-600 hover:bg-blue-100" onClick={() => refetch()}><RefreshCw className="h-5 w-5" /></Button>
          <Button variant="ghost" size="icon" className="text-blue-600 hover:bg-blue-100" onClick={() => setIsModalOpen(true)}><Plus className="h-5 w-5" /></Button>
        </div>
      </div>

      {/* Filters */}
      <div className="p-4 bg-white border-b">
        <Input placeholder="Search Text" className="w-64 border-0 border-b border-gray-400 rounded-none bg-transparent focus-visible:ring-0" />
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto bg-white m-4 border rounded-sm shadow-sm">
        <table className="w-full text-sm text-slate-700">
          <thead className="bg-[#e8ecf1] border-b text-left text-gray-600 font-medium">
            <tr>
              <th className="px-4 py-3 w-10"><input type="checkbox" /></th>
              <th className="px-4 py-3 w-10"></th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Description</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan={4} className="p-6 text-center text-gray-500">Loading...</td></tr>}
            
            {charges?.map((c: any) => (
              <tr key={c.id} className="border-b hover:bg-gray-50 relative">
                <td className="px-4 py-4"><input type="checkbox" /></td>
                <td className="px-4 py-4">
                  <button onClick={() => setActiveMenu(activeMenu === c.id ? null : c.id)} className="p-1 hover:bg-gray-200 rounded">
                    <MoreVertical className="h-4 w-4 text-gray-500" />
                  </button>
                  {activeMenu === c.id && (
                    <div className="absolute left-10 top-10 z-20 w-32 bg-white border rounded-md shadow-lg py-1">
                      <button className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2"><Edit className="h-4 w-4 text-gray-500" /> Edit</button>
                      <button onClick={() => deleteMutation.mutate(c.id)} className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2 text-red-600"><Trash2 className="h-4 w-4" /> Delete</button>
                    </div>
                  )}
                </td>
                <td className="px-4 py-4 text-blue-600 font-medium">{c.name}</td>
                <td className="px-4 py-4">{c.description}</td>
              </tr>
            ))}
            
            {charges?.length === 0 && !isLoading && (
              <tr><td colSpan={4} className="p-6 text-center text-gray-500">No records found.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-lg p-6">
          <DialogHeader>
            <DialogTitle className="text-xl font-normal flex items-center gap-2">
              <span>+</span> New Service Charge List
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-6 mt-4">
            <div className="relative">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Name *</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} className="border-0 border-b border-gray-400 rounded-none focus-visible:ring-0 px-1" />
            </div>
            <div className="relative">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Description</label>
              <textarea 
                value={description} 
                onChange={(e) => setDescription(e.target.value)} 
                className="w-full border-0 border-b border-gray-400 p-1 text-sm outline-none bg-transparent resize-none h-20" 
              />
            </div>
          </div>
          <DialogFooter className="flex justify-start gap-4 pt-6">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button variant="ghost" className="text-blue-600" onClick={() => createMutation.mutate()} disabled={!name || createMutation.isPending}>
              {createMutation.isPending ? "Saving..." : "Save"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}