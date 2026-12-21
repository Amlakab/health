import { useState } from "react";
import { useTranslation } from "react-i18next";
import { usePatients } from "../../hooks/queries/usePatients";
import { Link, useNavigate } from "react-router-dom";
import { Search, Download, MessageSquare, MoreVertical, Printer, FileText, Edit, GitMerge, Trash2, CalendarPlus, Plus } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { TableSkeleton } from "../../components/primitives/Skeleton";
import { EmptyState } from "../../components/primitives/EmptyState";
import { toast } from "sonner";

export default function PatientList() {
  const { t } = useTranslation(["common", "patients"]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const { data, isLoading, isError } = usePatients({ search, page, limit: 20 });
  
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this patient?")) {
      toast.success("Patient deleted (UI only)");
      setActiveMenu(null);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 relative">
      
      {/* Header */}
      <div className="flex justify-between items-center p-6 bg-gradient-to-r from-slate-100 to-slate-200 border-b">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <span className="text-muted-foreground">👥</span> {t("patients:title")}
        </h1>
        <div className="flex gap-2">
            <Button variant="ghost" size="icon"><Download className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon" onClick={() => navigate("/patients/register")}><Plus className="h-4 w-4" /></Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 p-4 bg-white border-b">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search Text" value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 border-0 border-b rounded-none bg-transparent" />
        </div>
        <Input placeholder="Filter" className="w-48 border-0 border-b rounded-none bg-transparent" />
        <Input placeholder="Gender" className="w-32 border-0 border-b rounded-none bg-transparent" />
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Deceased</span>
          <input type="checkbox" className="h-4 w-4" />
        </div>
        <Button variant="link" className="text-blue-600">Import Patient</Button>
      </div>

      {/* Bulk Actions */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-50 border-b">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" className="flex items-center gap-2"><Download className="h-4 w-4" /> Download</Button>
          <Button variant="outline" size="sm" className="flex items-center gap-2"><MessageSquare className="h-4 w-4" /> Send Bulk sms</Button>
        </div>
        <span className="text-sm font-medium text-gray-700">0 Selected</span>
      </div>

      {/* Table */}
      {isLoading && <div className="p-6"><TableSkeleton /></div>}
      {isError && <div className="p-6 text-red-500">{t("patients:loadFailed")}</div>}
      {data?.data?.length === 0 && <div className="p-6"><EmptyState title={t("patients:empty")} /></div>}

      {data?.data?.length > 0 && (
        <div className="flex-1 overflow-auto bg-white">
          <table className="w-full text-sm">
            <thead className="bg-[#f4f6f9] text-gray-700 border-b">
              <tr>
                <th className="px-4 py-3 text-left w-12"><input type="checkbox" /></th>
                <th className="px-4 py-3 text-left w-12"></th>
                <th className="px-4 py-3 text-left">ID (MRN)</th>
                <th className="px-4 py-3 text-left">First Name</th>
                <th className="px-4 py-3 text-left">Middle Name</th>
                <th className="px-4 py-3 text-left">Last Name</th>
                <th className="px-4 py-3 text-left">Gender</th>
                <th className="px-4 py-3 text-left">Age</th>
                <th className="px-4 py-3 text-left">Telephone</th>
                <th className="px-4 py-3 text-left">Registration Date</th>
              </tr>
            </thead>
            <tbody>
              {data.data.map((p: any) => {
                const nameParts = (p.fullName || "").split(" ");
                const firstName = nameParts[0] || "-";
                const middleName = nameParts.length > 2 ? nameParts[1] : "-";
                const lastName = nameParts.length > 2 ? nameParts.slice(2).join(" ") : (nameParts[1] || "-");

                const age = p.dateOfBirth 
                  ? Math.floor((new Date().getTime() - new Date(p.dateOfBirth).getTime()) / 3.15576e+10) 
                  : "-";

                return (
                  <tr key={p.id} className="border-b hover:bg-gray-50 relative">
                    <td className="px-4 py-3"><input type="checkbox" /></td>
                    
                    {/* Action Menu Trigger */}
                    <td className="px-4 py-3">
                      <button 
                        onClick={() => setActiveMenu(activeMenu === p.id ? null : p.id)}
                        className="p-1 hover:bg-gray-200 rounded"
                      >
                        <MoreVertical className="h-4 w-4 text-gray-500" />
                      </button>
                      
                      {/* Dropdown Menu */}
                      {activeMenu === p.id && (
                        <div className="absolute left-10 top-10 z-20 w-56 bg-white border rounded-md shadow-lg py-1">
                          <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center gap-2"><Printer className="h-4 w-4 text-gray-500" /> Print Index Card</button>
                          <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center gap-2"><FileText className="h-4 w-4 text-gray-500" /> Add Note</button>
                          <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center gap-2"><MessageSquare className="h-4 w-4 text-gray-500" /> Send sms</button>
                          
                          <button 
                            onClick={() => navigate(`/patients/${p.id}/edit`)} 
                            className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center gap-2"
                          >
                            <Edit className="h-4 w-4 text-gray-500" /> Edit
                          </button>

                          <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center gap-2"><GitMerge className="h-4 w-4 text-gray-500" /> Merge Patient To</button>
                          <button onClick={() => handleDelete(p.id)} className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center gap-2 text-red-600"><Trash2 className="h-4 w-4" /> Delete</button>
                          
                          <div className="border-t my-1"></div>
                          
                          {/* 🔥 THIS IS THE ADD APPOINTMENT FIX */}
                          <button 
                            onClick={() => navigate(`/assignments?patientId=${p.id}`)} 
                            className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center gap-2"
                          >
                            <CalendarPlus className="h-4 w-4 text-gray-500" /> Add Appointment
                          </button>
                        </div>
                      )}
                    </td>

                    <td className="px-4 py-3">
                      <Link to={`/patients/${p.id}`} className="text-blue-600 hover:underline">
                        {p.mrn || p.id}
                      </Link>
                    </td>
                    <td className="px-4 py-3 font-medium text-gray-800">{firstName}</td>
                    <td className="px-4 py-3">{middleName}</td>
                    <td className="px-4 py-3 font-medium text-gray-800">{lastName}</td>
                    <td className="px-4 py-3">{p.gender || "-"}</td>
                    <td className="px-4 py-3">{age !== "-" ? `${age} Years` : "-"}</td>
                    <td className="px-4 py-3">{p.user?.phone || p.phone || "-"}</td>
                    <td className="px-4 py-3">{new Date(p.createdAt).toLocaleDateString()}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}