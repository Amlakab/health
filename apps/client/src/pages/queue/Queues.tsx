import { Search, RefreshCw, ArrowLeft } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";

export default function Queues() {
  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="flex items-center p-3 bg-blue-100/50 border-b">
        <h1 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <span className="bg-slate-800 text-white p-1 rounded-sm text-xs">💬</span> Queues
        </h1>
        <div className="flex gap-2 ml-4">
          <Button variant="ghost" size="icon" className="text-blue-600"><ArrowLeft className="h-5 w-5" /></Button>
          <Button variant="ghost" size="icon" className="text-blue-600"><RefreshCw className="h-5 w-5" /></Button>
        </div>
      </div>

      <div className="flex items-center gap-4 p-4 bg-white border-b">
        <Input placeholder="Search Text" className="w-64 border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        <Input placeholder="Type" className="w-48 border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        <div className="relative">
           <label className="text-xs text-gray-500 absolute -top-3 left-0">Completed</label>
           <Input defaultValue="No" className="w-40 border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        </div>
      </div>

      <div className="flex-1 overflow-auto bg-white m-4 border rounded-sm shadow-sm">
        <table className="w-full text-xs text-slate-700">
          <thead className="bg-[#f4f6f9] border-b text-left text-gray-600">
            <tr>
              <th className="px-3 py-4 w-8"><input type="checkbox" /></th>
              <th className="px-3 py-4">Patient</th>
              <th className="px-3 py-4">Room</th>
              <th className="px-3 py-4">Doctor</th>
              <th className="px-3 py-4">Type</th>
              <th className="px-3 py-4">Queue Time</th>
              <th className="px-3 py-4">Service Time</th>
              <th className="px-3 py-4">Completed</th>
            </tr>
          </thead>
          <tbody>
             <tr>
              <td colSpan={8} className="px-4 py-8 text-center text-gray-400">
                No queues found.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}