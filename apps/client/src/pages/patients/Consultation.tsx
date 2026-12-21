import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { RefreshCw, ArrowLeft, MoreVertical } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { appointmentApi } from "../../api/appointments";
import { useAuthStore } from "../../store/authStore";

export default function Consultation() {
  const user = useAuthStore((s) => s.user);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [showOnlyMine, setShowOnlyMine] = useState(user?.role === "DOCTOR");

  // 🔥 FETCH REAL DATA
  const { data, isLoading, refetch } = useQuery({
    queryKey: ["consultationsTable", search, showOnlyMine],
    queryFn: async () => {
      const response = await appointmentApi.getConsultationsTable({
        search: search,
        showOnlyMine: showOnlyMine,
      });
      return response.data; // The backend returns { data: [...] }
    },
  });

  return (
    <div className="flex flex-col h-full bg-slate-50 relative">
      <div className="flex items-center p-3 bg-blue-100/50 border-b">
        <h1 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <span className="bg-slate-800 text-white p-1 rounded-sm text-xs">💬</span> Consultation
        </h1>
        <div className="flex gap-2 ml-4">
          <Button variant="ghost" size="icon" className="text-blue-600"><ArrowLeft className="h-5 w-5" /></Button>
          <Button variant="ghost" size="icon" className="text-blue-600" onClick={() => refetch()}><RefreshCw className="h-5 w-5" /></Button>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-4 p-4 bg-white border-b text-sm">
        <Input 
          placeholder="Search Text" 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" 
        />
        <Input placeholder="Filter" className="border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        <Input placeholder="Start Date" className="border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        <Input placeholder="Start Date" className="border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        <Input placeholder="From Doctor Name" className="border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        <Input placeholder="To Doctor Name" className="border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        <Input placeholder="Type" className="border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        
        <div className="flex items-center gap-2 col-span-2">
          <span className="text-sm font-medium text-gray-600">Show only mine</span>
          <input 
            type="checkbox" 
            checked={showOnlyMine}
            onChange={(e) => setShowOnlyMine(e.target.checked)}
            disabled={user?.role === "DOCTOR"}
            className="h-5 w-10 rounded-full appearance-none bg-gray-200 checked:bg-blue-600 relative cursor-pointer before:content-[''] before:absolute before:h-4 before:w-4 before:bg-white before:rounded-full before:top-0.5 before:left-0.5 checked:before:translate-x-5 before:transition-transform disabled:opacity-50" 
          />
        </div>
      </div>

      <div className="flex-1 overflow-auto bg-white m-4 border rounded-sm shadow-sm">
        <table className="w-full text-xs text-slate-700">
          <thead className="bg-[#f4f6f9] border-b text-left text-gray-500">
            <tr>
              <th className="px-3 py-3 w-8"><input type="checkbox" /></th>
              <th className="px-3 py-3 w-8"></th>
              <th className="px-3 py-3">MRN</th>
              <th className="px-3 py-3">Patient Name</th>
              <th className="px-3 py-3">Urgent</th>
              <th className="px-3 py-3">Patient Convenience</th>
              <th className="px-3 py-3">Consulted Department</th>
              <th className="px-3 py-3">Consulted Doctor</th>
              <th className="px-3 py-3">Consulting Doctor</th>
              <th className="px-3 py-3">Brief_history</th>
              <th className="px-3 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan={11} className="p-8 text-center">Loading...</td></tr>}
            
            {/* 🔥 RENDER REAL DATA */}
            {data?.map((c: any) => (
              <tr key={c.id} className="border-b hover:bg-gray-50 relative">
                <td className="px-3 py-4"><input type="checkbox" /></td>
                <td className="px-3 py-4">
                  <button onClick={() => setActiveMenu(activeMenu === c.id ? null : c.id)} className="p-1 hover:bg-gray-200 rounded">
                    <MoreVertical className="h-4 w-4 text-gray-500" />
                  </button>
                  {activeMenu === c.id && (
                    <div className="absolute left-10 top-8 z-20 w-40 bg-white border rounded-md shadow-lg py-1">
                      <button className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2 text-gray-700">✏️ Edit</button>
                      <button className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2 text-gray-700">✏️ Transfer</button>
                      <button className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2 text-gray-700">🗑 Delete</button>
                    </div>
                  )}
                </td>
                <td className="px-3 py-4 text-red-500">{c.mrn}</td>
                <td className="px-3 py-4">{c.patientName}</td>
                <td className="px-3 py-4">{c.urgent}</td>
                <td className="px-3 py-4">{c.seen}</td>
                <td className="px-3 py-4">{c.room}</td>
                <td className="px-3 py-4">{c.consultedDoctor}</td>
                <td className="px-3 py-4">{c.consultingDoctor}</td>
                <td className="px-3 py-4">{c.history}</td>
                <td className="px-3 py-4 whitespace-pre-line">
                  {new Date(c.date).toLocaleString('en-US', {
                    month: 'short', day: '2-digit', year: 'numeric',
                    hour: '2-digit', minute: '2-digit'
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}