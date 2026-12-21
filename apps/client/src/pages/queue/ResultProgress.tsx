import { Search, RefreshCw, ArrowLeft } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";

export default function ResultProgress() {
  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="flex items-center p-3 bg-blue-100/50 border-b">
        <h1 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
           ✏️ Result_progress
        </h1>
        <div className="flex gap-2 ml-4">
          <Button variant="ghost" size="icon" className="text-blue-600"><ArrowLeft className="h-5 w-5" /></Button>
          <Button variant="ghost" size="icon" className="text-blue-600"><RefreshCw className="h-5 w-5" /></Button>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-4 p-4 bg-white border-b text-sm">
        <Input placeholder="Search Text" className="border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        <div className="relative">
           <label className="text-xs text-gray-500 absolute -top-3 left-0">Order status</label>
           <Input defaultValue="Completed" className="border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        </div>
        <div className="relative">
           <label className="text-xs text-gray-500 absolute -top-3 left-0">Result Date</label>
           <Input type="date" defaultValue="2026-12-10" className="border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        </div>
        <Input placeholder="Ordered Date" className="border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-600">Show only mine</span>
          <input type="checkbox" className="h-5 w-10 rounded-full appearance-none bg-gray-200 checked:bg-blue-600 relative cursor-pointer before:content-[''] before:absolute before:h-4 before:w-4 before:bg-white before:rounded-full before:top-0.5 before:left-0.5 checked:before:translate-x-5 before:transition-transform" />
        </div>
      </div>

      <div className="flex-1 overflow-auto bg-white m-4 border rounded-sm shadow-sm">
        <table className="w-full text-xs text-slate-700">
          <thead className="bg-[#f4f6f9] border-b text-left text-gray-600">
            <tr>
              <th className="px-3 py-4">Pid</th>
              <th className="px-3 py-4">Patient_name</th>
              <th className="px-3 py-4">Sample_id</th>
              <th className="px-3 py-4">Ordered_date</th>
              <th className="px-3 py-4">Result_date</th>
              <th className="px-3 py-4">Total_order</th>
              <th className="px-3 py-4">Completed</th>
              <th className="px-3 py-4">Rejected</th>
              <th className="px-3 py-4">Requested</th>
            </tr>
          </thead>
          <tbody>
             <tr>
              <td colSpan={9} className="px-4 py-8 text-center text-gray-400">
                No results found.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}