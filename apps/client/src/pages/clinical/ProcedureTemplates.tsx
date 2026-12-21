import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, RefreshCw, Plus, MoreVertical, Trash2 } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../../components/ui/dialog";
import { toast } from "sonner";
import api from "../../api/axiosClient";

export default function ProcedureTemplates() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [templateType, setTemplateType] = useState("");

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["procedure", id],
    queryFn: async () => (await api.get(`/settings/procedures/${id}`)).data.data,
    enabled: !!id,
  });

  const createMutation = useMutation({
    mutationFn: () => api.post(`/settings/procedures/${id}/templates`, { name, templateType }),
    onSuccess: () => {
      toast.success("Template created");
      setIsModalOpen(false);
      qc.invalidateQueries({ queryKey: ["procedure", id] });
      setName(""); setTemplateType("");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (templateId: string) => api.delete(`/settings/procedures/${id}/templates/${templateId}`),
    onSuccess: () => {
      toast.success("Deleted");
      qc.invalidateQueries({ queryKey: ["procedure", id] });
      setActiveMenu(null);
    },
  });

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="flex justify-between items-center p-4 bg-[#e2ebf2] border-b border-slate-300">
        <h1 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <span className="text-green-600">✓</span> Procedure Settings
        </h1>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon" onClick={() => navigate("/settings/procedures")}><ArrowLeft className="h-5 w-5" /></Button>
          <Button variant="ghost" size="icon" onClick={() => refetch()}><RefreshCw className="h-5 w-5" /></Button>
          <Button variant="ghost" size="icon" onClick={() => setIsModalOpen(true)}><Plus className="h-5 w-5" /></Button>
        </div>
      </div>

      <div className="m-4 bg-white border rounded-sm shadow-sm">
        <table className="w-full text-sm text-slate-700">
          <thead className="bg-[#e8ecf1] border-b text-left text-gray-600">
            <tr>
              <th className="px-4 py-3 w-10"><input type="checkbox" /></th>
              <th className="px-4 py-3 w-10"></th>
              <th className="px-4 py-3">Template Name</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan={3} className="p-4 text-center">Loading...</td></tr>}
            {data?.templates?.map((t: any) => (
              <tr key={t.id} className="border-b hover:bg-gray-50 relative">
                <td className="px-4 py-3"><input type="checkbox" /></td>
                <td className="px-4 py-3">
                  <button onClick={() => setActiveMenu(activeMenu === t.id ? null : t.id)} className="p-1 hover:bg-gray-200 rounded">
                    <MoreVertical className="h-4 w-4 text-gray-500" />
                  </button>
                  {activeMenu === t.id && (
                    <div className="absolute left-10 top-10 z-20 w-32 bg-white border rounded-md shadow-lg py-1">
                      <button onClick={() => deleteMutation.mutate(t.id)} className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600 flex items-center gap-2">
                        <Trash2 className="h-4 w-4" /> Delete
                      </button>
                    </div>
                  )}
                </td>
                <td className="px-4 py-3">{t.name}</td>
              </tr>
            ))}
            {data?.templates?.length === 0 && <tr><td colSpan={3} className="p-6 text-center text-gray-500">No templates found.</td></tr>}
          </tbody>
        </table>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-lg p-6">
          <DialogHeader>
            <DialogTitle className="text-xl font-normal flex items-center gap-2"><span>+</span> New Procedure Templates</DialogTitle>
          </DialogHeader>
          <div className="space-y-6 mt-4">
            <div className="relative">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Name *</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} className="border-0 border-b rounded-none" />
            </div>
            <div className="relative">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Procedure Template Type *</label>
              <select value={templateType} onChange={(e) => setTemplateType(e.target.value)} className="w-full border-0 border-b border-gray-400 p-2 outline-none bg-transparent">
                <option value="">Select Type</option>
                <option value="Patient Procedure">Patient Procedure</option>
                <option value="Operation Note">Operation Note</option>
              </select>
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