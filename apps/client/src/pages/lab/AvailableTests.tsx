import { useState } from "react";
import { Search, RefreshCw, ArrowLeft, Plus, MoreVertical, ChevronUp } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../../components/ui/dialog";
import { toast } from "sonner";

export default function AvailableTests() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [isPanelModalOpen, setIsPanelModalOpen] = useState(false);
  const [isTestModalOpen, setIsTestModalOpen] = useState(false); // 🔥 Added state for Test modal

  // Dummy data
  const orders = [
    { id: "1", name: "Urine Analysis", type: "Laboratory" },
    { id: "2", name: "Parasitology Tests", type: "Laboratory" },
    { id: "3", name: "Immunoassay Tests", type: "Laboratory" },
    { id: "4", name: "Immunoassay", type: "Laboratory" },
    { id: "5", name: "Hematology Tests", type: "Laboratory" },
  ];

  const panels = [
    { id: "1", name: "Body fluid analysis: WBC count", abbr: "WBC(fluid)", orders: "Body Fluid Analysis", price: "650" },
    { id: "2", name: "Stool examination", abbr: "stool", orders: "Parasitology Tests", price: "120" },
    { id: "3", name: "Electrolyte panel", abbr: "Electrolyte", orders: "Electrolyte Tests", price: "770" },
    { id: "4", name: "Electrolyte panel", abbr: "Electrolyte", orders: "Electrolyte Tests", price: "770" },
    { id: "5", name: "rrr", abbr: "wert", orders: "X-ray", price: "1200" },
  ];

  const tests = [
    { id: "1", name: "Sella Turcica", abbr: "XR-0007", price: "550", order: "" },
    { id: "2", name: "FBS (fasting blood sugar)[serum]", abbr: "FBS", price: "300", order: "0" },
    { id: "3", name: "IBil (indirect bilirubin)[serum]", abbr: "IBil", price: "120", order: "0" },
    { id: "4", name: "CXR-PA/AP", abbr: "XR-0017", price: "550", order: "" },
    { id: "5", name: "Cortisol [urine]", abbr: "Corti(u)", price: "1100", order: "0" },
  ];

  return (
    <div className="flex flex-col h-full bg-slate-50 relative">
      {/* Header */}
      <div className="flex justify-between items-center p-4 bg-[#e2ebf2] border-b border-slate-300">
        <h1 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <span className="text-lg">⚗️</span> Available Tests
        </h1>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon" className="text-blue-600 hover:bg-blue-100"><ArrowLeft className="h-5 w-5" /></Button>
          <Button variant="ghost" size="icon" className="text-blue-600 hover:bg-blue-100"><RefreshCw className="h-5 w-5" /></Button>
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-2 gap-4 p-4 flex-1 overflow-auto">
        
        {/* LEFT PANEL: Investigation Orders */}
        <div className="bg-white border rounded-md shadow-sm flex flex-col">
          <div className="bg-[#0b3b60] text-white px-4 py-3 flex justify-between items-center rounded-t-md">
            <span className="font-semibold text-sm">Investigation Orders</span>
            <ChevronUp className="h-5 w-5" />
          </div>
          
          <div className="flex items-center gap-4 p-4 border-b">
            <Input placeholder="Search Text" className="w-48 border-0 border-b border-gray-400 rounded-none bg-transparent focus-visible:ring-0" />
            <Input placeholder="Type" className="w-48 border-0 border-b border-gray-400 rounded-none bg-transparent focus-visible:ring-0" />
          </div>

          <div className="flex-1">
            <table className="w-full text-sm text-slate-700">
              <thead className="bg-[#e8ecf1] border-b text-left text-gray-600">
                <tr>
                  <th className="px-4 py-3 w-10"><input type="checkbox" /></th>
                  <th className="px-4 py-3 w-10"></th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Type</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id} className="border-b hover:bg-gray-50 relative">
                    <td className="px-4 py-3"><input type="checkbox" /></td>
                    <td className="px-4 py-3">
                      <button onClick={() => setActiveMenu(activeMenu === o.id ? null : o.id)} className="p-1 hover:bg-gray-200 rounded">
                        <MoreVertical className="h-4 w-4 text-gray-500" />
                      </button>
                    </td>
                    <td className="px-4 py-3 text-blue-600 font-medium">{o.name}</td>
                    <td className="px-4 py-3">{o.type}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-2 border-t flex justify-end">
            <Button variant="ghost" size="icon" className="text-blue-600" onClick={() => setIsOrderModalOpen(true)}>
              <Plus className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* RIGHT PANEL: Investigation Panel & Test */}
        <div className="flex flex-col gap-4">
          
          {/* Investigation Panel */}
          <div className="bg-white border rounded-md shadow-sm flex flex-col">
            <div className="bg-[#0b3b60] text-white px-4 py-3 flex justify-between items-center rounded-t-md">
              <span className="font-semibold text-sm">Investigation panel</span>
              <ChevronUp className="h-5 w-5" />
            </div>
            
            <div className="flex items-center gap-4 p-4 border-b">
              <Input placeholder="Search Text" className="w-48 border-0 border-b border-gray-400 rounded-none bg-transparent focus-visible:ring-0" />
              <Input placeholder="Type" className="w-48 border-0 border-b border-gray-400 rounded-none bg-transparent focus-visible:ring-0" />
            </div>

            <div className="flex-1">
              <table className="w-full text-sm text-slate-700">
                <thead className="bg-[#e8ecf1] border-b text-left text-gray-600">
                  <tr>
                    <th className="px-4 py-3 w-10"><input type="checkbox" /></th>
                    <th className="px-4 py-3 w-10"></th>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Abbr</th>
                    <th className="px-4 py-3">Orders</th>
                    <th className="px-4 py-3">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {panels.map((p) => (
                    <tr key={p.id} className="border-b hover:bg-gray-50">
                      <td className="px-4 py-3"><input type="checkbox" /></td>
                      <td className="px-4 py-3"><MoreVertical className="h-4 w-4 text-gray-500" /></td>
                      <td className="px-4 py-3 text-blue-600 font-medium">{p.name}</td>
                      <td className="px-4 py-3">{p.abbr}</td>
                      <td className="px-4 py-3">{p.orders}</td>
                      <td className="px-4 py-3">{p.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-2 border-t flex justify-end">
               <Button variant="ghost" size="icon" className="text-blue-600" onClick={() => setIsPanelModalOpen(true)}>
                 <Plus className="h-5 w-5" />
               </Button>
            </div>
          </div>

          {/* Investigation Test */}
          <div className="bg-white border rounded-md shadow-sm flex flex-col flex-1">
            <div className="bg-[#0b3b60] text-white px-4 py-3 flex justify-between items-center rounded-t-md">
              <span className="font-semibold text-sm">Investigation test</span>
              <ChevronUp className="h-5 w-5" />
            </div>
            
            <div className="flex items-center gap-4 p-4 border-b">
              <Input placeholder="Search Text" className="w-48 border-0 border-b border-gray-400 rounded-none bg-transparent focus-visible:ring-0" />
              <Input placeholder="Type" className="w-48 border-0 border-b border-gray-400 rounded-none bg-transparent focus-visible:ring-0" />
              <Button variant="link" className="text-blue-600 font-medium">Import Normal Range</Button>
            </div>

            <div className="flex-1">
              <table className="w-full text-sm text-slate-700">
                <thead className="bg-[#e8ecf1] border-b text-left text-gray-600">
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
                  {tests.map((t) => (
                    <tr key={t.id} className="border-b hover:bg-gray-50">
                      <td className="px-4 py-3"><input type="checkbox" /></td>
                      <td className="px-4 py-3"><MoreVertical className="h-4 w-4 text-gray-500" /></td>
                      <td className="px-4 py-3 text-blue-600 font-medium">{t.name}</td>
                      <td className="px-4 py-3">{t.abbr}</td>
                      <td className="px-4 py-3">{t.price}</td>
                      <td className="px-4 py-3">{t.order}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-2 border-t flex justify-end">
               {/* 🔥 THIS IS THE FIX: Added onClick to open the Test Modal */}
               <Button variant="ghost" size="icon" className="text-blue-600" onClick={() => setIsTestModalOpen(true)}>
                 <Plus className="h-5 w-5" />
               </Button>
            </div>
          </div>

        </div>
      </div>

      {/* Modal: New Order */}
      <Dialog open={isOrderModalOpen} onOpenChange={setIsOrderModalOpen}>
        <DialogContent className="max-w-lg p-6">
          <DialogHeader>
            <DialogTitle className="text-xl font-normal flex items-center gap-2">
              <span>+</span> New Order
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-6 mt-4">
            <div className="relative">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Name *</label>
              <Input className="border-0 border-b border-gray-400 rounded-none focus-visible:ring-0 px-1" />
            </div>
            <div className="relative">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Type *</label>
              <Input className="border-0 border-b border-gray-400 rounded-none focus-visible:ring-0 px-1" />
            </div>
          </div>
          <DialogFooter className="flex justify-start gap-4 pt-6">
            <Button variant="ghost" onClick={() => setIsOrderModalOpen(false)}>Cancel</Button>
            <Button variant="ghost" className="text-blue-600" onClick={() => { toast.success("Order Created"); setIsOrderModalOpen(false); }}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal: New Investigation Panel */}
      <Dialog open={isPanelModalOpen} onOpenChange={setIsPanelModalOpen}>
        <DialogContent className="max-w-lg p-6">
          <DialogHeader>
            <DialogTitle className="text-xl font-normal flex items-center gap-2">
              <span>+</span> New Investigation panel
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-6 mt-4">
             <div className="relative">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Lab order</label>
              <Input className="border-0 border-b border-gray-400 rounded-none focus-visible:ring-0 px-1" />
            </div>
            <div className="relative">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Name *</label>
              <Input className="border-0 border-b border-gray-400 rounded-none focus-visible:ring-0 px-1" />
            </div>
            <div className="relative">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Abbreviation *</label>
              <Input className="border-0 border-b border-gray-400 rounded-none focus-visible:ring-0 px-1" />
            </div>
             <div className="relative">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">00D 00H 00M</label>
              <Input className="border-0 border-b border-gray-400 rounded-none focus-visible:ring-0 px-1" />
            </div>
            <div className="relative">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Price *</label>
              <Input className="border-0 border-b border-gray-400 rounded-none focus-visible:ring-0 px-1" />
            </div>
             <div className="relative">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Vat Status *</label>
              <Input className="border-0 border-b border-gray-400 rounded-none focus-visible:ring-0 px-1" />
            </div>
          </div>
          <DialogFooter className="flex justify-start gap-4 pt-6">
            <Button variant="ghost" onClick={() => setIsPanelModalOpen(false)}>Cancel</Button>
            <Button variant="ghost" className="text-blue-600" onClick={() => { toast.success("Panel Created"); setIsPanelModalOpen(false); }}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 🔥 NEW: Modal for Investigation Test */}
      <Dialog open={isTestModalOpen} onOpenChange={setIsTestModalOpen}>
        <DialogContent className="max-w-lg p-6">
          <DialogHeader>
            <DialogTitle className="text-xl font-normal flex items-center gap-2">
              <span>+</span> New Investigation Test
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-6 mt-4">
            <div className="relative">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Name *</label>
              <Input className="border-0 border-b border-gray-400 rounded-none focus-visible:ring-0 px-1" />
            </div>
            <div className="relative">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Abbreviation</label>
              <Input className="border-0 border-b border-gray-400 rounded-none focus-visible:ring-0 px-1" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Price</label>
                <Input type="number" className="border-0 border-b border-gray-400 rounded-none focus-visible:ring-0 px-1" />
              </div>
              <div className="relative">
                <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Order</label>
                <Input type="number" className="border-0 border-b border-gray-400 rounded-none focus-visible:ring-0 px-1" />
              </div>
            </div>
          </div>
          <DialogFooter className="flex justify-start gap-4 pt-6">
            <Button variant="ghost" onClick={() => setIsTestModalOpen(false)}>Cancel</Button>
            <Button variant="ghost" className="text-blue-600" onClick={() => { toast.success("Test Created"); setIsTestModalOpen(false); }}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </div>
  );
}