import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, RefreshCw, Plus, MoreVertical, Trash2 } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../../components/ui/dialog";
import { toast } from "sonner";
import api from "../../api/axiosClient";
import { useQuery as useQueryCustom } from "@tanstack/react-query";

export default function LabResultTemplate() {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const [labTestId, setLabTestId] = useState("");
  const [result, setResult] = useState("");
  const [description, setDescription] = useState("");
  const [sex, setSex] = useState("All");
  const [minAge, setMinAge] = useState("");
  const [maxAge, setMaxAge] = useState("");

  // Fetch templates
  const { data: templates, isLoading, refetch } = useQuery({
    queryKey: ["labResultTemplates"],
    queryFn: async () => {
      const res = await api.get("/settings/lab-result-templates");
      return res.data.data;
    },
  });

  // Fetch lab tests (for dropdown)
  const { data: labTests } = useQuery({
    queryKey: ["labTestsList"],
    queryFn: async () => {
      const res = await api.get("/settings/lab-tests");
      return res.data.data;
    },
  });

  const createMutation = useMutation({
    mutationFn: () => api.post("/settings/lab-result-templates", {
      labTestId,
      result,
      description,
      sex,
      minAge: minAge ? parseInt(minAge) : null,
      maxAge: maxAge ? parseInt(maxAge) : null,
    }),
    onSuccess: () => {
      toast.success("Template added");
      setIsModalOpen(false);
      refetch();
    },
    onError: (err: any) => toast.error("Failed to add"),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/settings/lab-result-templates/${id}`),
    onSuccess: () => {
      toast.success("Deleted");
      queryClient.invalidateQueries({ queryKey: ["labResultTemplates"] });
      setActiveMenu(null);
    },
  });

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="flex justify-between items-center p-4 bg-[#e2ebf2] border-b border-slate-300">
        <h1 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <span className="text-green-600">✓</span> Lab Result Template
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
              <th className="px-4 py-3">Lab Test Name</th>
              <th className="px-4 py-3">Result</th>
              <th className="px-4 py-3">Description</th>
              <th className="px-4 py-3">Sex</th>
              <th className="px-4 py-3">Min Age</th>
              <th className="px-4 py-3">Max Age</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan={8} className="p-4 text-center">Loading...</td></tr>}
            {templates?.map((t: any) => (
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
                <td className="px-4 py-3">{t.labTest?.name || "N/A"}</td>
                <td className="px-4 py-3">{t.result}</td>
                <td className="px-4 py-3">{t.description}</td>
                <td className="px-4 py-3">{t.sex}</td>
                <td className="px-4 py-3">{t.minAge}</td>
                <td className="px-4 py-3">{t.maxAge}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-lg p-6">
          <DialogHeader>
            <DialogTitle className="text-xl font-normal flex items-center gap-2">
              <span>+</span> New Lab Result Template
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="relative">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1 z-10">Lab Test *</label>
              <select value={labTestId} onChange={(e) => setLabTestId(e.target.value)} className="w-full border-0 border-b border-gray-400 p-2 pt-3 outline-none text-sm bg-transparent">
                <option value="">Select Lab Test</option>
                {labTests?.map((lt: any) => (
                  <option key={lt.id} value={lt.id}>{lt.name}</option>
                ))}
              </select>
            </div>
            <div className="relative">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Result</label>
              <Input value={result} onChange={(e) => setResult(e.target.value)} className="border-0 border-b rounded-none focus-visible:ring-0" />
            </div>
            <div className="relative">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Description</label>
              <Input value={description} onChange={(e) => setDescription(e.target.value)} className="border-0 border-b rounded-none focus-visible:ring-0" />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="relative">
                <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Sex</label>
                <select value={sex} onChange={(e) => setSex(e.target.value)} className="w-full border-0 border-b border-gray-400 p-2 pt-3 outline-none text-sm bg-transparent">
                  <option value="All">All</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
              <div className="relative">
                <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Min Age</label>
                <Input type="number" value={minAge} onChange={(e) => setMinAge(e.target.value)} className="border-0 border-b rounded-none focus-visible:ring-0" />
              </div>
              <div className="relative">
                <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Max Age</label>
                <Input type="number" value={maxAge} onChange={(e) => setMaxAge(e.target.value)} className="border-0 border-b rounded-none focus-visible:ring-0" />
              </div>
            </div>
          </div>
          <DialogFooter className="flex justify-start gap-4 pt-6">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button variant="ghost" className="text-blue-600" onClick={() => createMutation.mutate()} disabled={!labTestId || createMutation.isPending}>
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}