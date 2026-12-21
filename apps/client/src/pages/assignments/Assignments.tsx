import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Search, MoreVertical, Trash2, ArrowRightLeft, Calendar, Download, RefreshCw, Plus, Edit, Ban, ClipboardList } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../../components/ui/dialog";
import { appointmentApi, doctorSearchApi } from "../../api/appointments";
import { usePatients } from "../../hooks/queries/usePatients"; 
import api from "../../api/axiosClient";
import { toast } from "sonner";

export default function Assignments() {
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const patientIdFromUrl = searchParams.get("patientId");
  
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["assignmentsTable", search],
    queryFn: async () => {
      const response = await appointmentApi.getAssignmentsTable({ search });
      return response.data;
    },
  });

  useEffect(() => {
    if (patientIdFromUrl) {
      setIsModalOpen(true);
    }
  }, [patientIdFromUrl]);

  const deleteMutation = useMutation({
    mutationFn: (id: string) => appointmentApi.cancel(id, "Cancelled by staff"),
    onSuccess: () => {
      toast.success("Appointment cancelled");
      queryClient.invalidateQueries({ queryKey: ["assignmentsTable"] });
      setActiveMenu(null);
    },
  });

  return (
    <div className="flex flex-col h-full bg-[#f4f6f9] relative">
      
      {/* Header */}
      <div className="flex justify-between items-center p-3 bg-[#0b3b60] text-white border-b border-gray-700">
        <div className="flex items-center gap-4">
          <h1 className="text-lg font-semibold flex items-center gap-2">
            <span className="bg-white/20 p-1 rounded-sm text-xs">☑</span> Waiting
          </h1>
          <button className="text-white/80 hover:text-white"><ArrowRightLeft className="h-4 w-4" /></button>
          <button className="text-white/80 hover:text-white" onClick={() => refetch()}><RefreshCw className="h-4 w-4" /></button>
          <button className="text-white/80 hover:text-white" onClick={() => setIsModalOpen(true)}><Plus className="h-4 w-4" /></button>
        </div>
        <div className="flex items-center gap-4">
          <div className="border border-green-400 text-green-400 px-4 py-1 rounded-full text-xs font-medium">
            Total Credit Patients <span className="ml-2 font-bold">0</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b bg-[#e2ebf2] text-sm">
        <button className="px-8 py-2 border-b-2 border-blue-600 text-blue-600 font-medium flex items-center gap-2 bg-blue-50/50"><span className="text-lg">≡</span> List</button>
        <button className="px-8 py-2 text-gray-500 hover:text-gray-700 font-medium flex items-center gap-2"><Calendar className="h-4 w-4" /> Calendar</button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-4 gap-4 p-4 bg-white border-b text-sm">
        <Input placeholder="Search Text" value={search} onChange={(e) => setSearch(e.target.value)} className="border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        <Input placeholder="Filter" className="border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        <div className="relative">
          <label className="text-[10px] text-gray-500 absolute -top-3 left-0">Date</label>
          <Input type="date" className="border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" defaultValue="2026-12-11" />
        </div>
        <Input placeholder="Type" className="border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        <Input placeholder="Patient Name" className="border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        <Input placeholder="Appointment Status" className="border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        <Input placeholder="Patient Status" className="border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
        <Input placeholder="Doctor Name" className="border-0 border-b border-gray-300 rounded-none bg-transparent focus-visible:ring-0" />
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto bg-white m-4 border rounded-sm shadow-sm">
        <table className="w-full text-xs text-slate-700">
          <thead className="bg-[#e8ecf1] border-b text-left text-gray-600 font-medium">
            <tr>
              <th className="px-3 py-3 w-8"><input type="checkbox" /></th>
              <th className="px-3 py-3 w-8"></th>
              <th className="px-3 py-3">MRN</th>
              <th className="px-3 py-3">Patient</th>
              <th className="px-3 py-3">Date</th>
              <th className="px-3 py-3">Appointed Doctor</th>
              <th className="px-3 py-3">Service_type</th>
              <th className="px-3 py-3">Start Time</th>
              <th className="px-3 py-3">End Time</th>
              <th className="px-3 py-3">Appointment Status</th>
              <th className="px-3 py-3">Patient Status</th>
              <th className="px-3 py-3">Patient Type</th>
              <th className="px-3 py-3">Ordered By</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan={13} className="p-8 text-center text-gray-400">Loading assignments...</td></tr>}
            
            {data?.map((app: any) => (
              <tr key={app.id} className="border-b hover:bg-blue-50/30 transition-colors relative">
                <td className="px-3 py-4"><input type="checkbox" /></td>
                <td className="px-3 py-4">
                  <button onClick={() => setActiveMenu(activeMenu === app.id ? null : app.id)} className="p-1 hover:bg-gray-200 rounded">
                    <MoreVertical className="h-4 w-4 text-gray-500" />
                  </button>
                  {activeMenu === app.id && (
                    <div className="absolute left-10 top-10 z-20 w-48 bg-white border rounded-md shadow-lg py-1">
                      <button className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2"><Edit className="h-4 w-4 text-gray-500" /> Edit</button>
                      <button onClick={() => deleteMutation.mutate(app.id)} className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2"><Trash2 className="h-4 w-4 text-gray-500" /> Delete</button>
                      <button className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2"><ArrowRightLeft className="h-4 w-4 text-gray-500" /> Transfer Case</button>
                      <button onClick={() => deleteMutation.mutate(app.id)} className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2"><Ban className="h-4 w-4 text-gray-500" /> Cancel Appointment</button>
                    </div>
                  )}
                </td>
                <td className="px-3 py-4">{app.mrn}</td>
                <td className="px-3 py-4 font-medium text-red-600">{app.patientName}</td>
                <td className="px-3 py-4 whitespace-pre-line">{app.date}</td>
                <td className="px-3 py-4">
                  <span>Dr. {app.doctorName}</span><br/>
                  <span className="text-gray-400 text-[10px]">({app.specialty})</span>
                </td>
                <td className="px-3 py-4">{app.serviceType}</td>
                <td className="px-3 py-4">{app.startTime}</td>
                <td className="px-3 py-4">{app.endTime}</td>
                <td className="px-3 py-4">{app.appStatus}</td>
                <td className="px-3 py-4">{app.patientStatus || "Alert"}</td>
                <td className="px-3 py-4">{app.patientType || "New Patient"}</td>
                <td className="px-3 py-4">{app.orderedBy}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <NewWaitingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        preSelectedPatientId={patientIdFromUrl} 
      />
    </div>
  );
}

// ==========================================
// NEW WAITING MODAL (Styled to match reference)
// ==========================================
function NewWaitingModal({ isOpen, onClose, preSelectedPatientId }: { isOpen: boolean; onClose: () => void; preSelectedPatientId?: string | null }) {
  const queryClient = useQueryClient();
  
  const [referral, setReferral] = useState(false);
  const [pkg, setPkg] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);
  const [serviceType, setServiceType] = useState("Outpatient");
  const [patientType, setPatientType] = useState("New Patient");
  const [status, setStatus] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");

  const [patientQuery, setPatientQuery] = useState("");
  const [doctorQuery, setDoctorQuery] = useState("");
  const [showPatientList, setShowPatientList] = useState(false);
  const [showDoctorList, setShowDoctorList] = useState(false);

  // Fetch patients
  const { data: patientData, isLoading: isLoadingPatients } = usePatients({ search: patientQuery, page: 1, limit: 5 });

  // Auto-fill patient
  useEffect(() => {
    if (preSelectedPatientId && isOpen) {
      api.get(`/patients/${preSelectedPatientId}`).then((res) => {
        setSelectedPatient(res.data.data);
        setPatientQuery(res.data.data.fullName);
      });
    }
  }, [preSelectedPatientId, isOpen]);

  // Fetch doctors
  const { data: doctorData, isLoading: isLoadingDoctors } = useQuery({
    queryKey: ["doctors", "search", doctorQuery],
    queryFn: () => doctorSearchApi.search({ search: doctorQuery, limit: 5 }),
    enabled: doctorQuery.length >= 2,
  });
  const doctors = doctorData?.data ?? doctorData ?? [];

  // Book appointment
  const bookMutation = useMutation({
    mutationFn: () => {
      if (!selectedPatient || !selectedDoctor) throw new Error("Please select both a patient and a doctor.");
      return appointmentApi.bookWalkIn({
        patientId: selectedPatient.id,
        doctorId: selectedDoctor.id,
        slotId: "WALK_IN_" + Date.now(),
        reasonNote: status,
      });
    },
    onSuccess: () => {
      toast.success("Appointment booked successfully!");
      queryClient.invalidateQueries({ queryKey: ["assignmentsTable"] });
      onClose();
    },
    onError: (err: any) => toast.error(err.response?.data?.message || err.message || "Failed to book appointment"),
  });

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-xl p-0 overflow-hidden">
        <DialogHeader className="px-6 pt-6 pb-2">
          <DialogTitle className="text-2xl font-normal flex items-center gap-2">
            <span>+</span> New Waiting
          </DialogTitle>
        </DialogHeader>

        <div className="px-6 pb-6 space-y-5 overflow-y-auto max-h-[75vh]">
          
          {/* Search Patient */}
          <div className="relative">
            <Input 
              placeholder="Search patient" 
              value={selectedPatient ? `${selectedPatient.fullName}` : patientQuery}
              onChange={(e) => {
                setPatientQuery(e.target.value);
                setSelectedPatient(null);
                setShowPatientList(true);
              }}
              onFocus={() => setShowPatientList(true)}
              className="border-0 border-b border-gray-400 rounded-none px-1 focus-visible:ring-0" 
            />
            <Search className="absolute right-2 top-2.5 text-blue-500 h-4 w-4" />
            
            {showPatientList && patientQuery.length >= 1 && !selectedPatient && (
              <div className="absolute top-full left-0 w-full z-50 bg-white border shadow-xl mt-1 rounded-md max-h-40 overflow-y-auto">
                {isLoadingPatients && <div className="p-2 text-xs text-gray-500">Searching...</div>}
                {patientData?.data?.map((p: any) => (
                  <div 
                    key={p.id} 
                    onClick={() => { setSelectedPatient(p); setShowPatientList(false); }}
                    className="p-2 hover:bg-gray-100 cursor-pointer text-sm border-b last:border-0"
                  >
                    <div className="font-medium">{p.fullName}</div>
                    <div className="text-xs text-gray-500">MRN: {p.mrn}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Service Type */}
          <div className="relative">
            <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">service type *</label>
            <select 
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
              className="w-full border-0 border-b border-gray-400 rounded-none p-1 focus:ring-0 text-sm outline-none bg-transparent"
            >
              <option value="Outpatient">Outpatient</option>
              <option value="Inpatient">Inpatient</option>
            </select>
          </div>

          {/* Department */}
          <div className="relative">
            <Input 
              placeholder="Department" 
              className="border-0 border-b border-gray-400 rounded-none px-1 focus-visible:ring-0" 
            />
            <Search className="absolute right-2 top-2.5 text-blue-500 h-4 w-4" />
          </div>

          {/* Department Specialty */}
          <div className="relative">
            <Input 
              placeholder="Department specialty" 
              className="border-0 border-b border-gray-400 rounded-none px-1 focus-visible:ring-0" 
            />
            <Search className="absolute right-2 top-2.5 text-gray-400 h-4 w-4" />
          </div>

          {/* Doctor Search */}
          <div className="relative">
            <Input 
              placeholder="Search for a doctor" 
              value={selectedDoctor ? selectedDoctor.fullName : doctorQuery}
              onChange={(e) => {
                setDoctorQuery(e.target.value);
                setSelectedDoctor(null);
                setShowDoctorList(true);
              }}
              onFocus={() => setShowDoctorList(true)}
              className="border-0 border-b border-gray-400 rounded-none px-1 focus-visible:ring-0" 
            />
            <Search className="absolute right-2 top-2.5 text-blue-500 h-4 w-4" />
            
            {showDoctorList && doctorQuery.length >= 2 && !selectedDoctor && (
              <div className="absolute top-full left-0 w-full z-50 bg-white border shadow-xl mt-1 rounded-md max-h-40 overflow-y-auto">
                {isLoadingDoctors && <div className="p-2 text-xs text-gray-500">Searching...</div>}
                {doctors.map((d: any) => (
                  <div 
                    key={d.id} 
                    onClick={() => { setSelectedDoctor(d); setShowDoctorList(false); }}
                    className="p-2 hover:bg-gray-100 cursor-pointer text-sm border-b last:border-0"
                  >
                    <div className="font-medium">{d.fullName}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Appointment Status */}
          <div>
            <div className="text-xs text-gray-500">Appointment Status</div>
            <div className="text-sm text-gray-400">Pending</div>
          </div>

          {/* Date */}
          <div className="flex items-center gap-2 border-b border-gray-400 pb-1">
            <span className="text-lg">🇪🇹</span>
            <input 
              type="date" 
              value={appointmentDate}
              onChange={(e) => setAppointmentDate(e.target.value)}
              className="bg-transparent text-sm outline-none flex-1"
            />
            <Calendar className="h-4 w-4 text-gray-400" />
          </div>

          {/* Status */}
          <div className="relative pt-2">
            <label className="text-xs text-gray-500 absolute -top-1 left-0 bg-white px-1">Status *</label>
            <Input 
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="border-0 border-b border-gray-400 rounded-none px-1 focus-visible:ring-0" 
            />
          </div>

          {/* Toggles & Patient Type */}
          <div className="flex items-center gap-4 pt-4">
            <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
              Referral
              <input type="checkbox" checked={referral} onChange={(e) => setReferral(e.target.checked)} className="h-5 w-10 rounded-full appearance-none bg-gray-300 checked:bg-blue-600 relative cursor-pointer before:content-[''] before:absolute before:h-4 before:w-4 before:bg-white before:rounded-full before:top-0.5 before:left-0.5 checked:before:translate-x-5 before:transition-transform" />
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
              Package
              <input type="checkbox" checked={pkg} onChange={(e) => setPkg(e.target.checked)} className="h-5 w-10 rounded-full appearance-none bg-gray-300 checked:bg-blue-600 relative cursor-pointer before:content-[''] before:absolute before:h-4 before:w-4 before:bg-white before:rounded-full before:top-0.5 before:left-0.5 checked:before:translate-x-5 before:transition-transform" />
            </label>
            
            <div className="relative flex-1">
              <label className="text-xs text-gray-500 absolute -top-3 left-0 bg-white px-1">Patient Type *</label>
              <select 
                value={patientType}
                onChange={(e) => setPatientType(e.target.value)}
                className="w-full border-0 border-b border-gray-400 rounded-none p-1 focus:ring-0 text-sm outline-none bg-transparent"
              >
                <option value="New Patient">New Patient</option>
                <option value="Repeat">Repeat</option>
              </select>
            </div>
          </div>
        </div>

        <DialogFooter className="flex justify-start gap-4 px-6 py-4 border-t">
          <Button variant="ghost" onClick={onClose} className="px-6 text-gray-600">
            Cancel
          </Button>
          <Button 
            variant="ghost" 
            className="text-blue-600 px-6" 
            onClick={() => bookMutation.mutate()}
            disabled={!selectedPatient || !selectedDoctor || bookMutation.isPending}
          >
            {bookMutation.isPending ? "Saving..." : "Save"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}