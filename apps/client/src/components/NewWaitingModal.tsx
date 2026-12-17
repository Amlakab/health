import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Calendar } from "lucide-react";

interface NewWaitingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NewWaitingModal({ isOpen, onClose }: NewWaitingModalProps) {
  const [referral, setReferral] = useState(false);
  const [pkg, setPkg] = useState(false);

  const handleSave = () => {
    // TODO: Connect to backend to book a walk-in appointment
    console.log("Saving waiting assignment...");
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-xl font-normal flex items-center gap-2">
            <span>+</span> New Waiting
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Patient Search */}
          <div className="relative">
            <Input placeholder="Search patient" className="border-0 border-b rounded-none focus-visible:ring-0 pr-8" />
            <span className="absolute right-2 top-2 text-blue-500">🔍</span>
          </div>

          {/* Service Type */}
          <div className="relative">
            <label className="text-sm text-gray-500 absolute -top-3 left-0 bg-white px-1">service type *</label>
            <select className="w-full border-0 border-b p-2 pt-3 outline-none text-sm bg-transparent">
              <option value="">Select Service Type</option>
              <option value="Outpatient">Outpatient</option>
              <option value="Inpatient">Inpatient</option>
            </select>
          </div>

          {/* Department */}
          <div className="relative">
            <Input placeholder="Department" className="border-0 border-b rounded-none focus-visible:ring-0 pr-8" />
            <span className="absolute right-2 top-2 text-blue-500">🔍</span>
          </div>

          {/* Department Specialty */}
          <div className="relative">
            <Input placeholder="Department specialty" className="border-0 border-b rounded-none focus-visible:ring-0 pr-8" />
            <span className="absolute right-2 top-2 text-gray-400">🔍</span>
          </div>

          {/* Doctor Search */}
          <div className="relative">
            <Input placeholder="Search for a doctor" className="border-0 border-b rounded-none focus-visible:ring-0 pr-8" />
            <span className="absolute right-2 top-2 text-blue-500">🔍</span>
          </div>

          {/* Appointment Status */}
          <div className="text-sm">
            <div className="text-gray-500 mb-1">Appointment Status</div>
            <div className="text-gray-400">Pending</div>
          </div>

          {/* Date */}
          <div className="flex items-center gap-2 border-b pb-2">
            <span className="text-lg">🇪🇹</span>
            <Calendar className="h-4 w-4 text-gray-400 ml-auto" />
          </div>

          {/* Status */}
          <div className="relative">
            <label className="text-sm text-gray-500 absolute -top-3 left-0 bg-white px-1">Status *</label>
            <Input className="border-0 border-b rounded-none focus-visible:ring-0" />
          </div>

          {/* Toggles + Patient Type */}
          <div className="flex items-center gap-4 pt-2">
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              Referral
              <input 
                type="checkbox" 
                checked={referral} 
                onChange={(e) => setReferral(e.target.checked)}
                className="h-5 w-10 rounded-full appearance-none bg-gray-200 checked:bg-blue-600 relative cursor-pointer before:content-[''] before:absolute before:h-4 before:w-4 before:bg-white before:rounded-full before:top-0.5 before:left-0.5 checked:before:translate-x-5 before:transition-transform" 
              />
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              Package
              <input 
                type="checkbox" 
                checked={pkg} 
                onChange={(e) => setPkg(e.target.checked)}
                className="h-5 w-10 rounded-full appearance-none bg-gray-200 checked:bg-blue-600 relative cursor-pointer before:content-[''] before:absolute before:h-4 before:w-4 before:bg-white before:rounded-full before:top-0.5 before:left-0.5 checked:before:translate-x-5 before:transition-transform" 
              />
            </label>
            <div className="relative flex-1">
              <label className="text-sm text-gray-500 absolute -top-3 left-0 bg-white px-1">Patient Type *</label>
              <Input className="border-0 border-b rounded-none focus-visible:ring-0" />
            </div>
          </div>
        </div>

        <DialogFooter className="flex justify-start gap-4 pt-6">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button variant="ghost" className="text-blue-600" onClick={handleSave}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}