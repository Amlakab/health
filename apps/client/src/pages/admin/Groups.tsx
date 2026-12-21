import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, RefreshCw, Plus, MoreVertical } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../../components/ui/dialog";
import api from "../../api/axiosClient";
import { toast } from "sonner";

export default function Groups() {
  const qc = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState("");

  // 🔥 FIX: Extract data properly and ensure refetch happens
  const { data: groups, isLoading, refetch } = useQuery({
    queryKey: ["groups"],
    queryFn: async () => {
      const res = await api.get("/users/groups");
      // If backend returns { data: [...] }, we return that array
      return res.data.data; 
    },
  });

    const createMutation = useMutation({
    mutationFn: () => api.post("/users/groups", { name }),
    onSuccess: (response) => {
      toast.success("Group created");
      setIsModalOpen(false);
      setName("");
      
      // 🔥 THE SIMPLEST FIX: Manually add the new group to the cache
      qc.setQueryData(["groups"], (oldData: any) => {
        const newGroup = response.data.data; // The newly created group from backend
        return oldData ? [newGroup, ...oldData] : [newGroup];
      });
    },
    onError: () => {
      toast.error("Failed to create group");
    }
  });

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="flex justify-between items-center p-4 bg-[#e2ebf2] border-b border-slate-300">
        <h1 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <span className="text-green-600">✓</span> Groups
        </h1>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon"><ArrowLeft className="h-5 w-5" /></Button>
          <Button variant="ghost" size="icon" onClick={() => refetch()}><RefreshCw className="h-5 w-5" /></Button>
          <Button variant="ghost" size="icon" onClick={() => setIsModalOpen(true)}><Plus className="h-5 w-5" /></Button>
        </div>
      </div>

      <div className="p-4 bg-white border-b">
        <Input placeholder="Search Text" className="w-64 border-0 border-b rounded-none bg-transparent" />
      </div>

      <div className="flex-1 overflow-auto bg-white m-4 border rounded-sm shadow-sm">
        <table className="w-full text-sm text-slate-700">
          <thead className="bg-[#e8ecf1] border-b text-left text-gray-600">
            <tr>
              <th className="px-4 py-3 w-10"><input type="checkbox" /></th>
              <th className="px-4 py-3 w-10"></th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Members</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr><td colSpan={4} className="p-6 text-center">Loading...</td></tr>
            )}
            
            {groups?.map((g: any) => (
              <tr key={g.id} className="border-b hover:bg-gray-50">
                <td className="px-4 py-4"><input type="checkbox" /></td>
                <td className="px-4 py-4"><MoreVertical className="h-4 w-4 text-gray-500" /></td>
                <td className="px-4 py-4">
                  <Link to={`/groups/${g.id}`} className="text-blue-600 font-medium hover:underline">{g.name}</Link>
                </td>
                <td className="px-4 py-4">{g.members?.length || 0}</td>
              </tr>
            ))}

            {groups?.length === 0 && !isLoading && (
              <tr><td colSpan={4} className="p-6 text-center text-gray-500">No groups found. Click + to add one.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-md p-6">
          <DialogHeader><DialogTitle className="text-xl font-normal flex items-center gap-2"><span>+</span> New Group</DialogTitle></DialogHeader>
          <div className="space-y-5 mt-4">
            <div className="relative">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Name *</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} className="border-0 border-b rounded-none" />
            </div>
          </div>
          <DialogFooter className="flex justify-start gap-4 pt-6">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button variant="ghost" className="text-blue-600" onClick={() => createMutation.mutate()} disabled={createMutation.isPending}>
              {createMutation.isPending ? "Saving..." : "Save"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}