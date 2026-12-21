import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, RefreshCw, Plus, MoreVertical, Trash2 } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../../components/ui/dialog";
import { toast } from "sonner";
import api from "../../api/axiosClient";

export default function MappingTable() {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const [senderTable, setSenderTable] = useState("");
  const [senderColumn, setSenderColumn] = useState("");
  const [receiverColumn, setReceiverColumn] = useState("");
  const [receiverTable, setReceiverTable] = useState("");
  const [setting, setSetting] = useState("");

  const { data: mappings, isLoading, refetch } = useQuery({
    queryKey: ["mappings"],
    queryFn: async () => {
      const res = await api.get("/settings/mappings");
      return res.data.data;
    },
  });

  const createMutation = useMutation({
    mutationFn: () => api.post("/settings/mappings", {
      senderTable, senderColumn, receiverColumn, receiverTable, setting,
    }),
    onSuccess: () => {
      toast.success("Mapping added");
      setIsModalOpen(false);
      setSenderTable(""); setSenderColumn(""); setReceiverColumn(""); setReceiverTable(""); setSetting("");
      refetch();
    },
    onError: () => toast.error("Failed to add"),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/settings/mappings/${id}`),
    onSuccess: () => {
      toast.success("Deleted");
      queryClient.invalidateQueries({ queryKey: ["mappings"] });
      setActiveMenu(null);
    },
  });

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="flex justify-between items-center p-4 bg-[#e2ebf2] border-b border-slate-300">
        <h1 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <span className="text-green-600">✓</span> Mapping Table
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
              <th className="px-4 py-3">Sender Table</th>
              <th className="px-4 py-3">Sender Column</th>
              <th className="px-4 py-3">Receiver Column</th>
              <th className="px-4 py-3">Receiver Table</th>
              <th className="px-4 py-3">Setting</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan={7} className="p-4 text-center">Loading...</td></tr>}
            {mappings?.map((m: any) => (
              <tr key={m.id} className="border-b hover:bg-gray-50 relative">
                <td className="px-4 py-3"><input type="checkbox" /></td>
                <td className="px-4 py-3">
                  <button onClick={() => setActiveMenu(activeMenu === m.id ? null : m.id)} className="p-1 hover:bg-gray-200 rounded">
                    <MoreVertical className="h-4 w-4 text-gray-500" />
                  </button>
                  {activeMenu === m.id && (
                    <div className="absolute left-10 top-10 z-20 w-32 bg-white border rounded-md shadow-lg py-1">
                      <button onClick={() => deleteMutation.mutate(m.id)} className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600 flex items-center gap-2">
                        <Trash2 className="h-4 w-4" /> Delete
                      </button>
                    </div>
                  )}
                </td>
                <td className="px-4 py-3">{m.senderTable}</td>
                <td className="px-4 py-3">{m.senderColumn}</td>
                <td className="px-4 py-3">{m.receiverColumn}</td>
                <td className="px-4 py-3">{m.receiverTable}</td>
                <td className="px-4 py-3">{m.setting}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-lg p-6">
          <DialogHeader>
            <DialogTitle className="text-xl font-normal flex items-center gap-2">
              <span>+</span> New Mapping Table
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            {[
              { label: "Sender Table *", value: senderTable, set: setSenderTable },
              { label: "Sender Column *", value: senderColumn, set: setSenderColumn },
              { label: "Receiver Column *", value: receiverColumn, set: setReceiverColumn },
              { label: "Receiver Table *", value: receiverTable, set: setReceiverTable },
              { label: "Setting *", value: setting, set: setSetting },
            ].map((f) => (
              <div key={f.label} className="relative">
                <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">{f.label}</label>
                <Input value={f.value} onChange={(e) => f.set(e.target.value)} className="border-0 border-b rounded-none focus-visible:ring-0" />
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