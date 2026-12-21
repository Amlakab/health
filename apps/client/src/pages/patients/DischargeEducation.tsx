import { Search, RefreshCw, ArrowLeft, Check } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";

export default function DischargeEducation() {
  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="flex items-center p-3 bg-blue-100/50 border-b">
        <h1 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <Check className="h-5 w-5" /> Discharge Education
        </h1>
        <div className="flex gap-2 ml-4">
          <Button variant="ghost" size="icon" className="text-blue-600"><ArrowLeft className="h-5 w-5" /></Button>
          <Button variant="ghost" size="icon" className="text-blue-600"><RefreshCw className="h-5 w-5" /></Button>
        </div>
      </div>

      <div className="flex items-center gap-4 p-4 bg-white border-b">
        <Input placeholder="Search Text" className="w-64 border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        <Input placeholder="Filter" className="w-48 border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        <div className="relative">
           <label className="text-xs text-gray-500 absolute -top-3 left-0">Date</label>
           <Input type="date" defaultValue="2026-12-10" className="w-40 border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        </div>
      </div>

      <div className="flex-1 overflow-auto bg-white m-4 border rounded-sm shadow-sm">
        <table className="w-full text-xs text-slate-700">
          <thead className="bg-[#f4f6f9] border-b text-left text-gray-600">
            <tr>
              <th className="px-3 py-4">MRN</th>
              <th className="px-3 py-4">Full Name</th>
              <th className="px-3 py-4">Diagnosis</th>
              <th className="px-3 py-4">Medication List Before Admission</th>
              <th className="px-3 py-4">Allergy Hx</th>
              <th className="px-3 py-4">Mention Pending Lab Result</th>
              <th className="px-3 py-4">Post Discharge Equipment</th>
              <th className="px-3 py-4">Hospital Stay Medicine Drug</th>
              <th className="px-3 py-4">Rate Patient And Care Giver</th>
              <th className="px-3 py-4">Admission Date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={10} className="px-4 py-8 text-center text-gray-400">
                No records found.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}