import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, RefreshCw, Plus, MoreVertical, Trash2 } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../../components/ui/dialog";
import { toast } from "sonner";
import api from "../../api/axiosClient";

interface Field {
  key: string;
  label: string;
  type?: "text" | "number" | "select" | "date" | "boolean" | "textarea";
  options?: string[];
}

interface Props {
  title: string;
  endpoint: string;
  queryKey: string;
  columns: { key: string; label: string }[];
  fields: Field[]; 
}

export default function SettingsUniversalPage({ title, endpoint, queryKey, columns, fields }: Props) {
  const qc = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [formData, setFormData] = useState<any>({});

  const { data, isLoading, refetch } = useQuery({
    queryKey: [queryKey],
    queryFn: async () => {
      const res = await api.get(endpoint);
      return res.data.data;
    },
  });

  const createMutation = useMutation({
    mutationFn: () => {
      const payload = { ...formData };
      fields.forEach((field) => {
        if (field.type === "number" && payload[field.key]) {
          payload[field.key] = parseFloat(payload[field.key]) || 0;
        }
      });
      return api.post(endpoint, payload);
    },
    onSuccess: () => {
      toast.success("Created successfully");
      setIsModalOpen(false);
      setFormData({});
      qc.invalidateQueries({ queryKey: [queryKey] });
    },
    onError: (err: any) => toast.error(err.response?.data?.message || "Failed to create"),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`${endpoint}/${id}`),
    onSuccess: () => {
      toast.success("Deleted");
      qc.invalidateQueries({ queryKey: [queryKey] });
      setActiveMenu(null);
    },
    onError: () => toast.error("Failed to delete"),
  });

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="flex justify-between items-center p-4 bg-[#e2ebf2] border-b border-slate-300">
        <h1 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <span className="text-green-600">✓</span> {title}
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
              {columns.map((col) => (
                <th key={col.key} className="px-4 py-3">{col.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan={columns.length + 2} className="p-6 text-center">Loading...</td></tr>}
            {data?.map((row: any) => (
              <tr key={row.id} className="border-b hover:bg-gray-50 relative">
                <td className="px-4 py-3"><input type="checkbox" /></td>
                <td className="px-4 py-3">
                  <button onClick={() => setActiveMenu(activeMenu === row.id ? null : row.id)} className="p-1 hover:bg-gray-200 rounded">
                    <MoreVertical className="h-4 w-4 text-gray-500" />
                  </button>
                  {activeMenu === row.id && (
                    <div className="absolute left-10 top-10 z-20 w-32 bg-white border rounded-md shadow-lg py-1">
                      <button onClick={() => deleteMutation.mutate(row.id)} className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600 flex items-center gap-2">
                        <Trash2 className="h-4 w-4" /> Delete
                      </button>
                    </div>
                  )}
                </td>
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3">
                    {typeof row[col.key] === 'boolean' ? (row[col.key] ? "Yes" : "No") : 
                     col.key === 'date' || col.key.endsWith('At') || col.key.endsWith('Date') ? new Date(row[col.key]).toLocaleDateString() : 
                     row[col.key] || "-"}
                  </td>
                ))}
              </tr>
            ))}
            {data?.length === 0 && !isLoading && (
              <tr><td colSpan={columns.length + 2} className="p-6 text-center text-gray-500">No records found.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-lg p-6 max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-normal flex items-center gap-2">
              <span>+</span> New {title}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-6 mt-4">
            {fields.map((field) => (
              <div key={field.key} className="relative">
                <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1 z-10">{field.label}</label>
                {field.type === "select" ? (
                  <select
                    value={formData[field.key] || ""}
                    onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                    className="w-full border-0 border-b border-gray-400 p-2 pt-3 outline-none text-sm bg-transparent"
                  >
                    <option value="">Select...</option>
                    {field.options?.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                ) : field.type === "boolean" ? (
                  <div className="pt-2">
                    <input
                      type="checkbox"
                      checked={formData[field.key] || false}
                      onChange={(e) => setFormData({ ...formData, [field.key]: e.target.checked })}
                      className="h-5 w-10 rounded-full appearance-none bg-gray-300 checked:bg-blue-600 relative cursor-pointer before:content-[''] before:absolute before:h-4 before:w-4 before:bg-white before:rounded-full before:top-0.5 before:left-0.5 checked:before:translate-x-5 before:transition-transform"
                    />
                  </div>
                ) : field.type === "textarea" ? (
                  <textarea
                    value={formData[field.key] || ""}
                    onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                    className="w-full border-0 border-b border-gray-400 p-1 text-sm outline-none bg-transparent resize-none h-20"
                  />
                ) : (
                  <Input
                    type={field.type === "number" ? "number" : field.type === "date" ? "date" : "text"}
                    value={formData[field.key] || ""}
                    onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                    className="border-0 border-b rounded-none focus-visible:ring-0"
                  />
                )}
              </div>
            ))}
          </div>
          <DialogFooter className="flex justify-start gap-4 pt-6">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button variant="ghost" className="text-blue-600" onClick={() => createMutation.mutate()}>
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}