import { useState } from "react";
import { Search, RefreshCw, ArrowLeft, MoreVertical } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

export default function OPDObservation() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const observations = [
    { id: "1", mrn: "193672", name: "ZUFAN GETANEH MERSHA", type: "New Patient", dept: "Samuel Demissie G/kidan- Internal Medicine", date: "Dec 10, 2026. 9:41 AM" },
    { id: "2", mrn: "215188", name: "TSEHAY BELAY DEMSSE", type: "New Patient", dept: "Samuel Demissie G/kidan- Internal Medicine", date: "Dec 10, 2026. 11:20 AM" },
    { id: "3", mrn: "206835", name: "BEGONESH GENETE MELESE", type: "New Patient", dept: "Dereje Kebede Worku- Gynecology", date: "Dec 10, 2026. 9:07 AM" },
    { id: "4", mrn: "215194", name: "BELONIYA SURAFEL MUSE", type: "New Patient", dept: "Birtukan Mulu Tiruneh- PEDIATRICS", date: "Dec 10, 2026. 10:42 AM" },
    { id: "5", mrn: "215182", name: "HAREGEWOIN ZEGEYE SELGEN", type: "New Patient", dept: "Dereje Kebede Worku- Gynecology", date: "Dec 10, 2026. 10:08 AM" },
    { id: "6", mrn: "167173", name: "ZIGIJU MINWAGAW MEKONNEN", type: "New Patient", dept: "Dereje Kebede Worku- Gynecology", date: "Dec 10, 2026. 9:21 AM" },
    { id: "7", mrn: "175238", name: "MIERAF BINIAM WUBESHET", type: "New Patient", dept: "Birtukan Mulu Tiruneh- PEDIATRICS", date: "Dec 10, 2026. 9:26 AM" },
    { id: "8", mrn: "215180", name: "KEBEBUSH ALEMU BEGASHAW", type: "New Patient", dept: "Samuel Demissie G/kidan- Internal Medicine", date: "Dec 10, 2026. 9:37 AM" },
    { id: "9", mrn: "205076", name: "MEKIDES WORKSHET MEKO", type: "Repeat", dept: "Dereje Kebede Worku- Gynecology", date: "Dec 10, 2026. 9:48 AM" },
    { id: "10", mrn: "203577", name: "ALEMZEWD MENGISTU TADESSE", type: "New Patient", dept: "Samuel Demissie G/kidan- Internal Medicine", date: "Dec 10, 2026. 7:59 AM" },
  ];

  return (
    <div className="flex flex-col h-full bg-slate-50 relative">
       {/* Header Tabs */}
       <div className="flex bg-[#e2ebf2] border-b border-gray-300">
        <button className="px-8 py-3 text-gray-600 font-medium">Patient Detail</button>
        <button className="px-8 py-3 text-gray-600 font-medium">Prescription</button>
        <button className="px-8 py-3 text-gray-600 font-medium">Patient procedures</button>
      </div>

      <div className="flex items-center p-3 bg-blue-100/50 border-b">
        <h1 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <span className="bg-slate-800 text-white p-1 rounded-sm text-xs">👤</span> OPD Observation
        </h1>
        <div className="flex gap-2 ml-4">
          <Button variant="ghost" size="icon" className="text-blue-600"><ArrowLeft className="h-5 w-5" /></Button>
          <Button variant="ghost" size="icon" className="text-blue-600"><RefreshCw className="h-5 w-5" /></Button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 p-4 bg-white border-b text-sm">
        <Input placeholder="Search Text" className="border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        <Input placeholder="Filter" className="border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        <div className="relative">
           <label className="text-xs text-gray-500 absolute -top-3 left-0">Observation Date</label>
           <Input type="date" defaultValue="2026-12-10" className="border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        </div>
        <Input placeholder="Encounter status" className="border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
      </div>

      <div className="flex-1 overflow-auto bg-white m-4 border rounded-sm shadow-sm">
        <table className="w-full text-xs text-slate-700">
          <thead className="bg-[#f4f6f9] border-b text-left text-gray-600">
            <tr>
              <th className="px-3 py-4 w-8"><input type="checkbox" /></th>
              <th className="px-3 py-4 w-8"></th>
              <th className="px-3 py-4">MRN</th>
              <th className="px-3 py-4">Patient Name</th>
              <th className="px-3 py-4">Schedule Type</th>
              <th className="px-3 py-4">Department</th>
              <th className="px-3 py-4">Observation Date</th>
            </tr>
          </thead>
          <tbody>
            {observations.map((o) => (
              <tr key={o.id} className="border-b hover:bg-gray-50 relative">
                <td className="px-3 py-4"><input type="checkbox" /></td>
                <td className="px-3 py-4">
                  <button onClick={() => setActiveMenu(activeMenu === o.id ? null : o.id)} className="p-1 hover:bg-gray-200 rounded">
                    <MoreVertical className="h-4 w-4 text-gray-500" />
                  </button>
                  {activeMenu === o.id && (
                    <div className="absolute left-10 top-8 z-20 w-48 bg-white border rounded-md shadow-lg py-1">
                      <button className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2 text-gray-700">🛠 Services</button>
                      <button className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2 text-gray-700">🛠 Add Procedure</button>
                      <button className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2 text-gray-700">🛠 Oxygen Services</button>
                      <button className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2 text-gray-700">🚑 Ambulance Services</button>
                    </div>
                  )}
                </td>
                <td className="px-3 py-4">{o.mrn}</td>
                <td className="px-3 py-4 text-blue-600 font-medium">{o.name}</td>
                <td className="px-3 py-4">{o.type}</td>
                <td className="px-3 py-4">{o.dept}</td>
                <td className="px-3 py-4">{o.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}