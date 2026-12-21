import { useState } from "react";
import { ArrowLeft, RefreshCw, Plus, Upload, Camera, Search } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../../components/ui/dialog";
import { toast } from "sonner";

export default function OutsideOrders() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="flex justify-between items-center p-4 bg-[#e2ebf2] border-b border-slate-300">
        <h1 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <span className="text-green-600">✓</span> Outside Order
        </h1>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon"><ArrowLeft className="h-5 w-5" /></Button>
          <Button variant="ghost" size="icon"><RefreshCw className="h-5 w-5" /></Button>
          <Button variant="ghost" size="icon" onClick={() => setIsModalOpen(true)}><Plus className="h-5 w-5" /></Button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 p-4 bg-white border-b">
        <Input placeholder="Search Text" className="border-0 border-b rounded-none bg-transparent" />
        <Input placeholder="Filter" className="border-0 border-b rounded-none bg-transparent" />
        <div className="relative col-span-2">
          <label className="text-[10px] absolute -top-3 left-0">Date</label>
          <Input type="date" defaultValue="2026-12-12" className="border-0 border-b rounded-none bg-transparent" />
        </div>
      </div>

      <div className="flex-1 overflow-auto bg-white m-4 border rounded-sm shadow-sm">
        <table className="w-full text-sm text-slate-700">
          <thead className="bg-[#e8ecf1] border-b text-left text-gray-600">
            <tr>
              <th className="px-4 py-3 w-10"><input type="checkbox" /></th>
              <th className="px-4 py-3">Patient Name</th>
              <th className="px-4 py-3">Telephone</th>
              <th className="px-4 py-3">Date Of Birth</th>
              <th className="px-4 py-3">Gender</th>
              <th className="px-4 py-3">File_id</th>
              <th className="px-4 py-3">ID #</th>
            </tr>
          </thead>
          <tbody>
            <tr><td colSpan={7} className="p-8 text-center text-gray-500">No outside orders found.</td></tr>
          </tbody>
        </table>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-md p-6">
          <DialogHeader>
            <DialogTitle className="text-xl font-normal flex items-center gap-2"><span>+</span> New Outside Order</DialogTitle>
          </DialogHeader>
          <div className="space-y-5 mt-4">
            
            {/* Upload Box */}
            <div className="bg-gray-100 border rounded-md h-32 flex flex-col items-center justify-center gap-2">
              <div className="flex gap-4">
                <button className="text-xs text-gray-600 flex flex-col items-center gap-1 hover:text-blue-600"><Upload className="h-5 w-5" /> click to upload</button>
                <button className="text-xs text-gray-600 flex flex-col items-center gap-1 hover:text-blue-600"><Camera className="h-5 w-5" /> open Camera</button>
              </div>
            </div>

            <div className="relative">
              <label className="text-xs text-gray-500 absolute -top-2 left-0 bg-white px-1">Search patient</label>
              <div className="flex items-center border-b pb-1">
                <Input className="border-0 focus-visible:ring-0 flex-1" />
                <Search className="h-4 w-4 text-blue-500" />
              </div>
            </div>

            <div className="relative flex items-center gap-2 border-b pb-1">
              <span className="text-lg">🇪🇹</span>
              <Input placeholder="011 111 2345" className="border-0 focus-visible:ring-0 flex-1" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <label className="text-xs text-gray-500 absolute -top-2 left-0 bg-white px-1">Date of Birth (Age)</label>
                <Input type="number" defaultValue={0} className="border-0 border-b rounded-none" />
              </div>
              <div className="relative">
                <label className="text-xs text-gray-500 absolute -top-2 left-0 bg-white px-1">Date of Birth</label>
                <Input type="date" className="border-0 border-b rounded-none" />
              </div>
            </div>

            <div className="flex items-center gap-4 pt-1">
              <span className="text-xs text-gray-500">Gender</span>
              <label className="flex items-center gap-1 text-sm"><input type="radio" name="gender" defaultChecked /> Male</label>
              <label className="flex items-center gap-1 text-sm"><input type="radio" name="gender" /> Female</label>
            </div>

            <div className="relative pt-2">
              <label className="text-xs text-gray-500 absolute -top-1 left-0 bg-white px-1">Outside Order Type *</label>
              <Input className="border-0 border-b rounded-none" />
            </div>
          </div>
          <DialogFooter className="flex justify-start gap-4 pt-6">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button variant="ghost" className="text-blue-600" onClick={() => { toast.success("Order saved"); setIsModalOpen(false); }}>Next</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}