import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { RefreshCw, ArrowLeft, Plus, MoreVertical, ChevronUp, Trash2 } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { toast } from "sonner";
import api from "../../api/axiosClient";

export default function LabTests() {
  const queryClient = useQueryClient();
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  // 1. Fetch data
  const { data: tests, isLoading, refetch } = useQuery({
    queryKey: ["labTests"],
    queryFn: async () => {
      const res = await api.get("/settings/lab-tests");
      return res.data.data;
    },
  });

  // 2. Delete
  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/settings/lab-tests/${id}`),
    onSuccess: () => {
      toast.success("Deleted");
      queryClient.invalidateQueries({ queryKey: ["labTests"] });
      setActiveMenu(null);
    },
    onError: (err: any) => toast.error("Failed to delete"),
  });

  return (
    <div className="flex flex-col h-full bg-slate-50 relative">
      {/* Header */}
      <div className="flex justify-between items-center p-4 bg-[#e2ebf2] border-b border-slate-300">
        <h1 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <span className="text-green-600">✓</span> Lab Tests
        </h1>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon" className="text-blue-600 hover:bg-blue-100"><ArrowLeft className="h-5 w-5" /></Button>
          <Button variant="ghost" size="icon" className="text-blue-600 hover:bg-blue-100" onClick={() => refetch()}><RefreshCw className="h-5 w-5" /></Button>
        </div>
      </div>

      {/* Accordion Card */}
      <div className="m-4 bg-white border rounded-md shadow-sm flex-1 flex flex-col">
        <div className="bg-[#0b3b60] text-white px-4 py-3 flex justify-between items-center rounded-t-md">
          <span className="font-semibold text-sm">Investigation test</span>
          <ChevronUp className="h-5 w-5" />
        </div>

        <div className="flex items-center gap-4 p-4 border-b">
          <Input placeholder="Search Text" className="w-48 border-0 border-b border-gray-400 rounded-none bg-transparent focus-visible:ring-0" />
          <Input placeholder="Type" className="w-48 border-0 border-b border-gray-400 rounded-none bg-transparent focus-visible:ring-0" />
          <Button variant="link" className="text-blue-600 font-medium">Import Normal Range</Button>
        </div>

        <div className="flex-1 overflow-auto">
          <table className="w-full text-sm text-slate-700">
            <thead className="bg-[#e8ecf1] border-b text-left text-gray-600 font-medium">
              <tr>
                <th className="px-4 py-3 w-10"><input type="checkbox" /></th>
                <th className="px-4 py-3 w-10"></th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Abbr</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Order</th>
              </tr>
            </thead>
            <tbody>
              {isLoading && <tr><td colSpan={6} className="p-6 text-center text-gray-500">Loading...</td></tr>}
              
              {tests?.map((t: any) => (
                <tr key={t.id} className="border-b hover:bg-gray-50 relative">
                  <td className="px-4 py-3"><input type="checkbox" /></td>
                  <td className="px-4 py-3">
                    <button onClick={() => setActiveMenu(activeMenu === t.id ? null : t.id)} className="p-1 hover:bg-gray-200 rounded">
                      <MoreVertical className="h-4 w-4 text-gray-500" />
                    </button>
                    {activeMenu === t.id && (
                      <div className="absolute left-10 top-10 z-20 w-32 bg-white border rounded-md shadow-lg py-1">
                        <button className="w-full text-left px-4 py-2 hover:bg-gray-100">Edit</button>
                        <button onClick={() => deleteMutation.mutate(t.id)} className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600">Delete</button>
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 text-blue-600 font-medium">{t.name}</td>
                  <td className="px-4 py-3">{t.abbr}</td>
                  <td className="px-4 py-3">{t.price}</td>
                  <td className="px-4 py-3">{t.order}</td>
                </tr>
              ))}

              {tests?.length === 0 && !isLoading && (
                <tr><td colSpan={6} className="p-6 text-center text-gray-500">No records found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        
        <div className="flex justify-end p-2 border-t">
           <Button variant="ghost" className="text-blue-600"><Plus className="h-5 w-5" /></Button>
        </div>
      </div>
    </div>
  );
}