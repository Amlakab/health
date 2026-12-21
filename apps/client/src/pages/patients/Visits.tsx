import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { RefreshCw, ArrowLeft, MoreVertical } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { useAuthStore } from "../../store/authStore";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

// 🔥 IMPORT YOUR EXISTING API MODULE
import { appointmentApi } from "../../api/appointments"; 

export default function Visits() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [showOnlyMine, setShowOnlyMine] = useState(user?.role === "DOCTOR");
  const [encounterStatus, setEncounterStatus] = useState("Opened");

  // 🔥 USE YOUR EXISTING API MODULE DIRECTLY INSIDE useQuery
  const { data, isLoading, refetch } = useQuery({
    queryKey: ["visitsTable", search, showOnlyMine, encounterStatus],
    queryFn: async () => {
      // This calls the list method in your appointmentApi file
      const response = await appointmentApi.list({
        search: search,
        showOnlyMine: showOnlyMine,
        status: encounterStatus,
      });
      // Your API returns { data: [...] } or a paginated object, so we return it
      return response;
    },
  });

  const handleRowClick = (visit: any) => {
    if (!visit.id) {
      toast.error("encounter_id missing");
      return;
    }
    navigate(`/patients/${visit.id}`);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 relative">
      {/* Header */}
      <div className="flex justify-between items-center p-3 bg-blue-100/50 border-b">
        <h1 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <span className="bg-slate-800 text-white p-1 rounded-sm text-xs">☑</span> Visits
        </h1>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="text-blue-600"><ArrowLeft className="h-5 w-5" /></Button>
          <Button variant="ghost" size="icon" className="text-blue-600" onClick={() => refetch()}><RefreshCw className="h-5 w-5" /></Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4 p-4 bg-white border-b text-sm">
        <Input placeholder="Search Text" value={search} onChange={(e) => setSearch(e.target.value)} className="w-48 border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        <Input placeholder="Filter" className="w-32 border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        <div className="relative">
          <label className="text-xs text-gray-500 absolute -top-3 left-0">Date</label>
          <Input type="date" defaultValue="2026-12-10" className="w-36 border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        </div>
        <Input placeholder="Encounter status" value={encounterStatus} onChange={(e) => setEncounterStatus(e.target.value)} className="w-36 border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-600">Show only mine</span>
          <input type="checkbox" checked={showOnlyMine} onChange={(e) => setShowOnlyMine(e.target.checked)} disabled={user?.role === "DOCTOR"} className="h-5 w-10 rounded-full appearance-none bg-gray-200 checked:bg-blue-600 relative cursor-pointer before:content-[''] before:absolute before:h-4 before:w-4 before:bg-white before:rounded-full before:top-0.5 before:left-0.5 checked:before:translate-x-5 before:transition-transform disabled:opacity-50" />
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto bg-white m-4 border rounded-sm">
        <table className="w-full text-xs text-slate-700">
          <thead className="bg-[#f4f6f9] border-b text-left text-gray-500">
            <tr>
              <th className="px-3 py-3 w-8"><input type="checkbox" /></th>
              <th className="px-3 py-3 w-8"></th>
              <th className="px-3 py-3">MRN</th>
              <th className="px-3 py-3">Patient Name</th>
              <th className="px-3 py-3">Gender</th>
              <th className="px-3 py-3">Date</th>
              <th className="px-3 py-3">Reason</th>
              <th className="px-3 py-3">Sensitivity</th>
              <th className="px-3 py-3">Doctor Name</th>
              <th className="px-3 py-3">Service Type</th>
              <th className="px-3 py-3">Consult Status</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan={11} className="p-8 text-center">Loading...</td></tr>}
            
            {/* RENDER REAL DATA - Notice the structure depends on your backend response */}
            {data?.data?.map((visit: any) => (
              <tr key={visit.id} onClick={() => handleRowClick(visit)} className="border-b hover:bg-gray-50 cursor-pointer relative">
                <td className="px-3 py-4" onClick={(e) => e.stopPropagation()}><input type="checkbox" /></td>
                <td className="px-3 py-4" onClick={(e) => e.stopPropagation()}>
                  <button onClick={() => setActiveMenu(activeMenu === visit.id ? null : visit.id)} className="p-1 hover:bg-gray-200 rounded">
                    <MoreVertical className="h-4 w-4 text-gray-500" />
                  </button>
                </td>
                <td className="px-3 py-4">{visit.patient?.mrn}</td>
                <td className="px-3 py-4 text-blue-600 font-medium">{visit.patient?.user?.firstName} {visit.patient?.user?.lastName}</td>
                <td className="px-3 py-4">{visit.patient?.gender}</td>
                <td className="px-3 py-4 whitespace-pre-line">{new Date(visit.createdAt).toLocaleString()}</td>
                <td className="px-3 py-4 text-blue-500">{visit.reasonNote || "N/A"}</td>
                <td className="px-3 py-4">Category II</td>
                <td className="px-3 py-4">Dr. {visit.doctor?.user?.lastName}</td>
                <td className="px-3 py-4">{visit.source || "Outpatient"}</td>
                <td className="px-3 py-4">{visit.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}