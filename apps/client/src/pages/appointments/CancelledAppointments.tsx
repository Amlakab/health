import { Search, RefreshCw, ArrowLeft } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";

export default function CancelledAppointments() {
  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Header */}
      <div className="flex justify-between items-center p-4 bg-[#e2ebf2] border-b border-slate-300">
        <h1 className="text-xl font-bold flex items-center gap-2 text-slate-700">
          <span className="text-gray-500 text-2xl leading-none">🚫</span> Cancelled Appointment
        </h1>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon" className="text-blue-600 hover:bg-blue-100">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-blue-600 hover:bg-blue-100">
            <RefreshCw className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex items-center gap-4 p-4 bg-white border-b">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-0 top-2.5 h-4 w-4 text-gray-400" />
          <Input 
            placeholder="Search Text" 
            className="pl-6 border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" 
          />
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto bg-white m-4 border rounded-md shadow-sm">
        <table className="w-full text-sm text-slate-700">
          <thead className="bg-[#f4f6f9] border-b text-left text-gray-600">
            <tr>
              <th className="px-4 py-4 w-12"><input type="checkbox" className="h-4 w-4" /></th>
              <th className="px-4 py-4 font-semibold">Doctor</th>
              <th className="px-4 py-4 font-semibold">Start Date</th>
              <th className="px-4 py-4 font-semibold">End Date</th>
              <th className="px-4 py-4 font-semibold">No Of Patients</th>
            </tr>
          </thead>
          <tbody>
            {/* Empty state matching your screenshot */}
            <tr>
              <td colSpan={5} className="px-4 py-16 text-center text-gray-400">
                {/* If you want an icon here, you can add one */}
                <p>No cancelled appointments found.</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}