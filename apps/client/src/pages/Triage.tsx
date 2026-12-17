import { useState } from "react";
import { Search, RefreshCw, ArrowLeft, Download, Plus } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../components/ui/dialog";
import { useForm } from "react-hook-form";

export default function Triage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const { register, handleSubmit, reset } = useForm();

  // Dummy data matching your screenshot
  const triagePatients = [
    { id: "1", date: "Dec 10, 2026 8:45 AM", mrn: "194243", name: "KEOL SENBETO DEJENE", sex: "Male", age: "10 Years", department: "Pediatrics", physician: "Dr. Birtukan Mulu Tiruneh", vitalTaken: false },
    { id: "2", date: "Dec 10, 2026 9:30 AM", mrn: "206528", name: "BABY BETHELHEM FISHEHA BEKELE", sex: "Male", age: "8 Years", department: "Pediatrics", physician: "Dr. Birtukan Mulu Tiruneh", vitalTaken: false },
    { id: "3", date: "Dec 10, 2026 9:45 AM", mrn: "212056", name: "RAHMA AHMED AWAL", sex: "Female", age: "38 Years", department: "Gynecology", physician: "Dr. Birhanu Kebede Dina", vitalTaken: false },
    { id: "4", date: "Dec 10, 2026 9:45 AM", mrn: "215181", name: "LIYA TESFAYE GEBRE", sex: "Female", age: "35 Years", department: "Dermatology", physician: "Dr. Mengistu Haletework Tafese", vitalTaken: false },
    { id: "5", date: "Dec 10, 2026 9:45 AM", mrn: "215185", name: "MIKIAS NIGUSSE REDA", sex: "Male", age: "13 Years", department: "Ortho", physician: "Dr. Natan Wondwesen Elsa", vitalTaken: false },
    { id: "6", date: "Dec 10, 2026 10:30 AM", mrn: "212179", name: "TSIGEREDA ASHENAFI MAMO", sex: "Male", age: "52 Years", department: "Ortho", physician: "Dr. Natan Wondwesen Elsa", vitalTaken: false },
  ];

  const handleOpenModal = (patient: any) => {
    setSelectedPatient(patient);
    setIsModalOpen(true);
  };

  const onSubmit = (data: any) => {
    console.log("Saved Vitals:", data);
    // Add API call here later
    reset();
    setIsModalOpen(false);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 relative">
      {/* Header */}
      <div className="flex justify-between items-center p-4 bg-[#e2ebf2] border-b border-slate-300">
        <h1 className="text-xl font-bold flex items-center gap-2 text-slate-700">
          <span className="text-blue-600">☑</span> Triage
        </h1>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon" className="text-blue-600 hover:bg-blue-100"><ArrowLeft className="h-5 w-5" /></Button>
          <Button variant="ghost" size="icon" className="text-blue-600 hover:bg-blue-100"><RefreshCw className="h-5 w-5" /></Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-6 p-4 bg-white border-b">
        <Input placeholder="Search Text" className="w-64 border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        <Input placeholder="Filter" className="w-48 border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        <Input placeholder="Department" className="w-48 border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        <Input placeholder="Doctor Name" className="w-48 border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        <div className="relative">
           <label className="text-xs text-gray-500 absolute -top-3 left-0">Date</label>
           <Input type="date" className="w-40 border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" defaultValue="2026-12-10" />
        </div>
      </div>
      
      {/* Second Filter Row */}
      <div className="flex items-center gap-6 px-4 pb-4 bg-white border-b">
         <Input placeholder="service type" className="w-48 border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
         <Input placeholder="Laboratory Status" className="w-48 border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
         <Input placeholder="Radiology Status" className="w-48 border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
         <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-600">Vital Taken</span>
          <input type="checkbox" className="h-8 w-14 rounded-full appearance-none bg-gray-200 checked:bg-blue-600 relative cursor-pointer before:content-[''] before:absolute before:h-6 before:w-6 before:bg-white before:rounded-full before:top-1 before:left-1 checked:before:translate-x-6 before:transition-transform" />
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto bg-white">
        <table className="w-full text-sm text-slate-700">
          <thead className="bg-[#f4f6f9] border-b text-left text-gray-500">
            <tr>
              <th className="px-4 py-3 w-24">Date</th>
              <th className="px-4 py-3">MRN</th>
              <th className="px-4 py-3">Patient Name</th>
              <th className="px-4 py-3">Sex</th>
              <th className="px-4 py-3">Age</th>
              <th className="px-4 py-3">Department</th>
              <th className="px-4 py-3">Physician</th>
              <th className="px-4 py-3">Vital Taken</th>
              <th className="px-4 py-3">Taken By</th>
              <th className="px-4 py-3 text-center">Vital</th>
              <th className="px-4 py-3">Laboratory Status</th>
              <th className="px-4 py-3">Radiology Status</th>
            </tr>
          </thead>
          <tbody>
            {triagePatients.map((p, index) => (
              <tr key={p.id} className={index === 1 ? "bg-blue-50/50 border-b" : "border-b hover:bg-gray-50"}>
                <td className="px-4 py-4 text-xs whitespace-pre-line">{p.date.replace(" ", "\n")}</td>
                <td className="px-4 py-4">{p.mrn}</td>
                <td className="px-4 py-4 font-medium text-green-600">{p.name}</td>
                <td className="px-4 py-4">{p.sex}</td>
                <td className="px-4 py-4">{p.age}</td>
                <td className="px-4 py-4">{p.department}</td>
                <td className="px-4 py-4 text-xs">{p.physician}</td>
                <td className="px-4 py-4 text-center">
                   {p.vitalTaken ? "✓" : "✕"}
                </td>
                <td className="px-4 py-4"></td>
                <td className="px-4 py-4 text-center">
                  <Button 
                    onClick={() => handleOpenModal(p)}
                    className="bg-[#0b3b60] hover:bg-[#1a537f] text-white w-12 h-16 rounded-md flex flex-col items-center justify-center gap-1"
                  >
                    <Plus className="h-4 w-4" />
                    <span className="text-[10px]">Vital</span>
                  </Button>
                </td>
                <td className="px-4 py-4"></td>
                <td className="px-4 py-4"></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* New Vitals Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-normal flex items-center gap-2">
              <span>+</span> New Vitals
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-4">
            {/* Row 1 */}
            <div className="grid grid-cols-3 gap-6">
              <div className="relative">
                <label className="text-sm text-gray-500 absolute -top-2 left-2 bg-white px-1">Reason *</label>
                <Input {...register("reason", { required: true })} className="border-t-0 border-l-0 border-r-0 border-b rounded-none focus-visible:ring-0" />
              </div>
              <div className="relative">
                <label className="text-sm text-gray-500 absolute -top-2 left-2 bg-white px-1">Sensitivity *</label>
                <Input {...register("sensitivity", { required: true })} className="border-t-0 border-l-0 border-r-0 border-b rounded-none focus-visible:ring-0" />
              </div>
              <div className="relative">
                <label className="text-sm text-gray-500 absolute -top-2 left-2 bg-white px-1">Means Of Arrival *</label>
                <select {...register("meansOfArrival", { required: true })} className="w-full border-t-0 border-l-0 border-r-0 border-b p-2 pt-3 outline-none text-sm bg-transparent">
                  <option value="">Select</option>
                  <option value="Walk-in">Walk-in</option>
                  <option value="Ambulance">Ambulance</option>
                  <option value="Wheelchair">Wheelchair</option>
                </select>
              </div>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-3 gap-6">
              <div className="relative">
                <label className="text-sm text-gray-500 absolute -top-2 left-2 bg-white px-1">Blood Pressure Systolic *</label>
                <Input {...register("bpSystolic", { required: true })} className="border-t-0 border-l-0 border-r-0 border-b rounded-none focus-visible:ring-0" />
              </div>
              <div className="relative">
                <label className="text-sm text-gray-500 absolute -top-2 left-2 bg-white px-1">Blood Pressure Diastolic *</label>
                <Input {...register("bpDiastolic", { required: true })} className="border-t-0 border-l-0 border-r-0 border-b rounded-none focus-visible:ring-0" />
              </div>
              <div className="relative">
                <label className="text-sm text-gray-500 absolute -top-2 left-2 bg-white px-1">pulse *</label>
                <Input {...register("pulse", { required: true })} className="border-t-0 border-l-0 border-r-0 border-b rounded-none focus-visible:ring-0" />
              </div>
            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-3 gap-6">
              <div className="relative">
                <label className="text-sm text-gray-500 absolute -top-2 left-2 bg-white px-1">Respiratory rate</label>
                <Input {...register("respiratoryRate")} className="border-t-0 border-l-0 border-r-0 border-b rounded-none focus-visible:ring-0" />
              </div>
              <div className="relative">
                <label className="text-sm text-gray-500 absolute -top-2 left-2 bg-white px-1">Temperature in °C *</label>
                <Input {...register("temperature", { required: true })} className="border-t-0 border-l-0 border-r-0 border-b rounded-none focus-visible:ring-0" />
              </div>
              <div className="relative">
                <label className="text-sm text-gray-500 absolute -top-2 left-2 bg-white px-1">temp_method *</label>
                <Input {...register("tempMethod", { required: true })} defaultValue="Axillary" className="border-t-0 border-l-0 border-r-0 border-b rounded-none focus-visible:ring-0" />
              </div>
            </div>

            {/* Row 4 */}
            <div className="grid grid-cols-4 gap-6 pt-4 items-end">
              <div className="relative col-span-1">
                <label className="text-sm text-gray-500 absolute -top-2 left-2 bg-white px-1">Oxygen Saturation(%) *</label>
                <Input {...register("oxygenSat", { required: true })} className="border-t-0 border-l-0 border-r-0 border-b rounded-none focus-visible:ring-0" />
              </div>
               <div className="flex items-center gap-2 col-span-1 pb-2">
                  <span className="text-sm font-medium text-gray-600">Any Supplemental Oxygen</span>
                  <input type="checkbox" {...register("supplementalOxygen")} className="h-8 w-14 rounded-full appearance-none bg-gray-200 checked:bg-blue-600 relative cursor-pointer before:content-[''] before:absolute before:h-6 before:w-6 before:bg-white before:rounded-full before:top-1 before:left-1 checked:before:translate-x-6 before:transition-transform" />
                </div>
              <div className="relative col-span-2">
                <label className="text-sm text-gray-500 absolute -top-2 left-2 bg-white px-1">Remark</label>
                <Input {...register("remark")} className="border-t-0 border-l-0 border-r-0 border-b rounded-none focus-visible:ring-0" />
              </div>
            </div>

            {/* Row 5 */}
            <div className="grid grid-cols-4 gap-6">
              <div className="relative">
                <label className="text-sm text-gray-500 absolute -top-2 left-2 bg-white px-1">Weight in KG</label>
                <Input {...register("weight")} className="border-t-0 border-l-0 border-r-0 border-b rounded-none focus-visible:ring-0" />
              </div>
              <div className="relative">
                <label className="text-sm text-gray-500 absolute -top-2 left-2 bg-white px-1">Height in CM</label>
                <Input {...register("height")} className="border-t-0 border-l-0 border-r-0 border-b rounded-none focus-visible:ring-0" />
              </div>
              <div className="relative">
                <label className="text-sm text-gray-500 absolute -top-2 left-2 bg-white px-1">BMI</label>
                <Input {...register("bmi")} className="border-t-0 border-l-0 border-r-0 border-b rounded-none focus-visible:ring-0" />
              </div>
              <div className="relative">
                <label className="text-sm text-gray-500 absolute -top-2 left-2 bg-white px-1">BSA</label>
                <Input {...register("bsa")} className="border-t-0 border-l-0 border-r-0 border-b rounded-none focus-visible:ring-0" />
              </div>
            </div>
            
            {/* Row 6 */}
            <div className="grid grid-cols-4 gap-6">
              <div className="relative">
                <label className="text-sm text-gray-500 absolute -top-2 left-2 bg-white px-1">Head Circumference(cm)</label>
                <Input {...register("headCircumference")} className="border-t-0 border-l-0 border-r-0 border-b rounded-none focus-visible:ring-0" />
              </div>
              <div className="relative">
                <label className="text-sm text-gray-500 absolute -top-2 left-2 bg-white px-1">MUAC</label>
                <Input {...register("muac")} className="border-t-0 border-l-0 border-r-0 border-b rounded-none focus-visible:ring-0" />
              </div>
              <div className="relative">
                <label className="text-sm text-gray-500 absolute -top-2 left-2 bg-white px-1">GCS</label>
                <Input {...register("gcs")} className="border-t-0 border-l-0 border-r-0 border-b rounded-none focus-visible:ring-0" />
              </div>
              <div className="relative">
                <label className="text-sm text-gray-500 absolute -top-2 left-2 bg-white px-1">Output</label>
                <Input {...register("output")} className="border-t-0 border-l-0 border-r-0 border-b rounded-none focus-visible:ring-0" />
              </div>
            </div>

            {/* Row 7 */}
            <div className="grid grid-cols-4 gap-6">
              <div className="relative">
                <label className="text-sm text-gray-500 absolute -top-2 left-2 bg-white px-1">Input</label>
                <Input {...register("input")} className="border-t-0 border-l-0 border-r-0 border-b rounded-none focus-visible:ring-0" />
              </div>
              <div className="relative">
                <label className="text-sm text-gray-500 absolute -top-2 left-2 bg-white px-1">RBS</label>
                <Input {...register("rbs")} className="border-t-0 border-l-0 border-r-0 border-b rounded-none focus-visible:ring-0" />
              </div>
              <div className="relative">
                <label className="text-sm text-gray-500 absolute -top-2 left-2 bg-white px-1">Urine Ketone</label>
                <Input {...register("urineKetone")} className="border-t-0 border-l-0 border-r-0 border-b rounded-none focus-visible:ring-0" />
              </div>
              <div className="relative">
                <label className="text-sm text-gray-500 absolute -top-2 left-2 bg-white px-1">AVPU Score</label>
                <Input {...register("avpuScore")} defaultValue="Alert" className="border-t-0 border-l-0 border-r-0 border-b rounded-none focus-visible:ring-0" />
              </div>
            </div>

            {/* Row 8 */}
            <div className="grid grid-cols-1 gap-6">
              <div className="relative">
                <label className="text-sm text-gray-500 absolute -top-2 left-2 bg-white px-1">Pain</label>
                <Input {...register("pain")} className="border-t-0 border-l-0 border-r-0 border-b rounded-none focus-visible:ring-0" />
              </div>
            </div>

            <DialogFooter className="pt-6">
              <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)} className="px-8 text-gray-600 border-none">
                Cancel
              </Button>
              <Button type="submit" variant="outline" className="px-8 text-blue-600 border-none hover:bg-blue-50">
                Save
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}