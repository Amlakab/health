import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, RefreshCw, Plus, MoreVertical, Trash2, ChevronUp } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../../components/ui/dialog";
import { toast } from "sonner";
import api from "../../api/axiosClient";

export default function WardDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const qc = useQueryClient();

  const [isBedroomModalOpen, setIsBedroomModalOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  
  // Form state for new bedroom
  const [bedroomData, setBedroomData] = useState({ name: "", roomNumber: "", bedroomLevel: "", status: "Active" });
  
  // Form state for new bed
  const [bedId, setBedId] = useState("");

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["ward", id],
    queryFn: async () => (await api.get(`/settings/wards/${id}`)).data.data,
    enabled: !!id,
  });

  const createBedroomMutation = useMutation({
    mutationFn: () => api.post(`/settings/wards/${id}/bedrooms`, bedroomData),
    onSuccess: () => {
      toast.success("Bedroom added");
      setIsBedroomModalOpen(false);
      qc.invalidateQueries({ queryKey: ["ward", id] });
    },
  });

  const createBedMutation = useMutation({
    mutationFn: (bedroomId: string) => api.post(`/settings/bedrooms/${bedroomId}/beds`, { serialId: bedId, status: "Available" }),
    onSuccess: () => {
      toast.success("Bed added");
      setBedId("");
      qc.invalidateQueries({ queryKey: ["ward", id] });
    },
  });

  const deleteBedroomMutation = useMutation({
    mutationFn: (bedroomId: string) => api.delete(`/settings/bedrooms/${bedroomId}`),
    onSuccess: () => {
      toast.success("Bedroom deleted");
      qc.invalidateQueries({ queryKey: ["ward", id] });
      setActiveMenu(null);
    },
  });

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="flex justify-between items-center p-4 bg-[#e2ebf2] border-b border-slate-300">
        <h1 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <span className="text-green-600">✓</span> {data?.name || "Ward"} Details
        </h1>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon" onClick={() => navigate("/settings/ward")}><ArrowLeft className="h-5 w-5" /></Button>
          <Button variant="ghost" size="icon" onClick={() => refetch()}><RefreshCw className="h-5 w-5" /></Button>
          <Button variant="ghost" size="icon" onClick={() => setIsBedroomModalOpen(true)}><Plus className="h-5 w-5" /></Button>
        </div>
      </div>

      <div className="m-4 bg-white border rounded-md shadow-sm flex flex-col flex-1 overflow-hidden">
        <div className="bg-[#0b3b60] text-white px-4 py-3 flex justify-between items-center rounded-t-md">
          <span className="font-semibold text-sm flex items-center gap-2"><span>🛏️</span> Bedrooms</span>
          <ChevronUp className="h-5 w-5" />
        </div>

        <div className="flex-1 overflow-auto p-4">
          {/* Bedrooms List */}
          <div className="border rounded-md">
            <table className="w-full text-sm text-slate-700">
              <thead className="bg-[#e8ecf1] border-b text-left text-gray-600">
                <tr>
                  <th className="px-4 py-3 w-10"><input type="checkbox" /></th>
                  <th className="px-4 py-3 w-10"></th>
                  <th className="px-4 py-3">Room Number</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Bedroom Level</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {data?.bedrooms?.map((bedroom: any) => (
                  <tr key={bedroom.id} className="border-b hover:bg-gray-50 relative">
                    <td className="px-4 py-3"><input type="checkbox" /></td>
                    <td className="px-4 py-3">
                      <button onClick={() => setActiveMenu(activeMenu === bedroom.id ? null : bedroom.id)} className="p-1 hover:bg-gray-200 rounded">
                        <MoreVertical className="h-4 w-4 text-gray-500" />
                      </button>
                      {activeMenu === bedroom.id && (
                        <div className="absolute left-10 top-10 z-20 w-32 bg-white border rounded-md shadow-lg py-1">
                          <button onClick={() => deleteBedroomMutation.mutate(bedroom.id)} className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600 flex items-center gap-2">
                            <Trash2 className="h-4 w-4" /> Delete
                          </button>
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3">{bedroom.roomNumber}</td>
                    <td className="px-4 py-3">{bedroom.name}</td>
                    <td className="px-4 py-3">{bedroom.bedroomLevel}</td>
                    <td className="px-4 py-3">{bedroom.status}</td>
                  </tr>
                ))}
                {data?.bedrooms?.length === 0 && <tr><td colSpan={6} className="p-6 text-center text-gray-500">No bedrooms added yet.</td></tr>}
              </tbody>
            </table>
          </div>

          {/* Beds Display below each bedroom */}
          <div className="mt-6 space-y-4">
            {data?.bedrooms?.map((bedroom: any) => (
              <div key={bedroom.id} className="border rounded-md overflow-hidden">
                <div className="bg-[#0b3b60] text-white px-4 py-2 flex justify-between items-center">
                  <span className="font-semibold text-sm">{bedroom.name}</span>
                  <div className="flex gap-2 items-center">
                    <Input 
                      placeholder="Bed Id" 
                      value={bedId} 
                      onChange={(e) => setBedId(e.target.value)} 
                      className="h-7 text-black w-24 bg-white" 
                    />
                    <Button size="sm" className="h-7 bg-blue-500 hover:bg-blue-600" onClick={() => createBedMutation.mutate(bedroom.id)}>
                      Add Bed
                    </Button>
                  </div>
                </div>
                <div className="p-4 bg-white">
                  <table className="w-full text-sm text-slate-700">
                    <thead className="bg-[#e8ecf1] border-b text-left text-gray-600">
                      <tr>
                        <th className="px-4 py-2 w-10"><input type="checkbox" /></th>
                        <th className="px-4 py-2 w-10"></th>
                        <th className="px-4 py-2">Serial Id</th>
                        <th className="px-4 py-2">Status</th>
                        <th className="px-4 py-2">Activeness</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bedroom.beds?.map((bed: any) => (
                        <tr key={bed.id} className="border-b hover:bg-gray-50">
                          <td className="px-4 py-2"><input type="checkbox" /></td>
                          <td className="px-4 py-2"><MoreVertical className="h-4 w-4 text-gray-500" /></td>
                          <td className="px-4 py-2">{bed.serialId}</td>
                          <td className="px-4 py-2">{bed.status}</td>
                          <td className="px-4 py-2">{bed.activeness}</td>
                        </tr>
                      ))}
                      {bedroom.beds?.length === 0 && <tr><td colSpan={5} className="p-4 text-center text-gray-500">No beds in this room.</td></tr>}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal: New Bedroom */}
      <Dialog open={isBedroomModalOpen} onOpenChange={setIsBedroomModalOpen}>
        <DialogContent className="max-w-lg p-6">
          <DialogHeader>
            <DialogTitle className="text-xl font-normal flex items-center gap-2"><span>+</span> New Bedroom</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="relative"><label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Room Number *</label><Input value={bedroomData.roomNumber} onChange={(e) => setBedroomData({...bedroomData, roomNumber: e.target.value})} className="border-0 border-b rounded-none" /></div>
            <div className="relative"><label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Name *</label><Input value={bedroomData.name} onChange={(e) => setBedroomData({...bedroomData, name: e.target.value})} className="border-0 border-b rounded-none" /></div>
            <div className="relative"><label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Bedroom Level *</label><Input value={bedroomData.bedroomLevel} onChange={(e) => setBedroomData({...bedroomData, bedroomLevel: e.target.value})} className="border-0 border-b rounded-none" /></div>
            <div className="relative"><label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Status *</label><Input value={bedroomData.status} onChange={(e) => setBedroomData({...bedroomData, status: e.target.value})} className="border-0 border-b rounded-none" /></div>
          </div>
          <DialogFooter className="flex justify-start gap-4 pt-6">
            <Button variant="ghost" onClick={() => setIsBedroomModalOpen(false)}>Cancel</Button>
            <Button variant="ghost" className="text-blue-600" onClick={() => createBedroomMutation.mutate()}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}