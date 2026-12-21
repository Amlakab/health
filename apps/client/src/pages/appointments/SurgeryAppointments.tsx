import { useState } from "react";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";

export default function SurgeryAppointments() {
  const [activeTab, setActiveTab] = useState("reservation");

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Tabs */}
      <div className="flex bg-white border-b">
        <button 
          onClick={() => setActiveTab("reservation")}
          className={`px-6 py-3 text-sm font-medium border-b-2 ${activeTab === "reservation" ? "border-blue-600 text-blue-600 bg-blue-50/50" : "border-transparent text-gray-600"}`}
        >
          OR Reservation
        </button>
        <button 
          onClick={() => setActiveTab("scheduling")}
          className={`px-6 py-3 text-sm font-medium border-b-2 ${activeTab === "scheduling" ? "border-blue-600 text-blue-600 bg-blue-50/50" : "border-transparent text-gray-600"}`}
        >
          OR Table Scheduling
        </button>
      </div>

      {/* Header */}
      <div className="flex justify-between items-center p-4 bg-[#e2ebf2] border-b border-slate-300">
        <h1 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <span className="text-green-600">✓</span> Surgery Appointments
        </h1>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon"><ArrowLeft className="h-5 w-5" /></Button>
          <Button variant="ghost" size="icon"><RefreshCw className="h-5 w-5" /></Button>
        </div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-5 gap-4 p-4 bg-white border-b">
        <Input placeholder="Search Text" className="border-0 border-b rounded-none bg-transparent" />
        <Input placeholder="Filter" className="border-0 border-b rounded-none bg-transparent" />
        <Input placeholder="service type *" className="border-0 border-b rounded-none bg-transparent" />
        <div className="relative col-span-2">
          <label className="text-[10px] absolute -top-3 left-0">Surgery Date</label>
          <Input type="date" defaultValue="2026-12-12" className="border-0 border-b rounded-none bg-transparent" />
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto bg-white m-4 border rounded-sm shadow-sm">
        <table className="w-full text-sm text-slate-700">
          <thead className="bg-[#e8ecf1] border-b text-left text-gray-600">
            <tr>
              <th className="px-4 py-3 w-10"><input type="checkbox" /></th>
              <th className="px-4 py-3">Patient</th>
              <th className="px-4 py-3">Surgery Room</th>
              <th className="px-4 py-3">Surgery Date</th>
              <th className="px-4 py-3">Surgeon</th>
              <th className="px-4 py-3">Planned Procedure</th>
              <th className="px-4 py-3">Diagnosis</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr><td colSpan={8} className="p-8 text-center text-gray-500">No surgery appointments found.</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}