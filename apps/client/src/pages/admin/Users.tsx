import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, RefreshCw, Plus, MoreVertical, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../../components/ui/dialog";
import api from "../../api/axiosClient";
import { toast } from "sonner";

export default function Users() {
  const qc = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ username: "", name: "", phone: "", email: "", sysadmin: false, disabled: false });

  const { data: users, isLoading, refetch } = useQuery({
    queryKey: ["users"],
    queryFn: async () => (await api.get("/users")).data.data,
  });

  const createMutation = useMutation({
    mutationFn: () => api.post("/users", { ...formData, role: "ADMIN" }),
    onSuccess: () => { toast.success("User created"); setIsModalOpen(false); qc.invalidateQueries({ queryKey: ["users"] }); },
  });

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="flex justify-between items-center p-4 bg-[#e2ebf2] border-b border-slate-300">
        <h1 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <span className="text-green-600">✓</span> Users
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
              <th className="px-4 py-3">Username</th>
              <th className="px-4 py-3">Reg. Date</th>
              <th className="px-4 py-3">Active</th>
              <th className="px-4 py-3">Sysadmin</th>
            </tr>
          </thead>
          <tbody>
            {users?.map((u: any) => (
              <tr key={u.id} className="border-b hover:bg-gray-50">
                <td className="px-4 py-4"><input type="checkbox" /></td>
                <td className="px-4 py-4"><MoreVertical className="h-4 w-4 text-gray-500" /></td>
                <td className="px-4 py-4">
                  <Link to={`/users/${u.id}`} className="text-blue-600 font-medium hover:underline">{u.email.split("@")[0]}</Link>
                  <div className="text-xs text-gray-500">{u.email}</div>
                </td>
                <td className="px-4 py-4">{u.email.split("@")[0]}</td>
                <td className="px-4 py-4">{new Date(u.createdAt).toLocaleString()}</td>
                <td className="px-4 py-4"><Check className="h-4 w-4 text-green-600" /></td>
                <td className="px-4 py-4">{u.role === "ADMIN" && <Check className="h-4 w-4 text-green-600" />}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-md p-6">
          <DialogHeader><DialogTitle className="text-xl font-normal flex items-center gap-2"><span>+</span> New User</DialogTitle></DialogHeader>
          <div className="space-y-5 mt-4">
            <div className="relative"><label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Username *</label><Input value={formData.username} onChange={(e) => setFormData({...formData, username: e.target.value})} className="border-0 border-b rounded-none" /></div>
            <div className="relative"><label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Name *</label><Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="border-0 border-b rounded-none" /></div>
            <div className="relative"><label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Phone No *</label><Input value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="border-0 border-b rounded-none" /></div>
            <div className="relative"><label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Email *</label><Input value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="border-0 border-b rounded-none" /></div>
            
            <div className="flex flex-col gap-2 pt-2">
              <label className="flex items-center gap-3 text-sm"><input type="checkbox" checked={formData.sysadmin} onChange={(e) => setFormData({...formData, sysadmin: e.target.checked})} className="h-5 w-10 rounded-full appearance-none bg-gray-300 checked:bg-blue-600 relative before:content-[''] before:absolute before:h-4 before:w-4 before:bg-white before:rounded-full before:top-0.5 before:left-0.5 checked:before:translate-x-5 before:transition-transform" /> Sysadmin</label>
              <label className="flex items-center gap-3 text-sm"><input type="checkbox" checked={formData.disabled} onChange={(e) => setFormData({...formData, disabled: e.target.checked})} className="h-5 w-10 rounded-full appearance-none bg-gray-300 checked:bg-blue-600 relative before:content-[''] before:absolute before:h-4 before:w-4 before:bg-white before:rounded-full before:top-0.5 before:left-0.5 checked:before:translate-x-5 before:transition-transform" /> Disabled</label>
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