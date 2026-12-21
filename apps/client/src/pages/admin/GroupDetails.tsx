import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, RefreshCw, Check, Users, Key } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import api from "../../api/axiosClient";

export default function GroupDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");

  // Fetch group details
  const { data: group, isLoading, refetch } = useQuery({
    queryKey: ["group", id],
    queryFn: async () => (await api.get(`/users/groups/${id}`)).data.data,
    enabled: !!id,
  });

  if (isLoading) return <div className="p-8">Loading...</div>;
  if (!group) return <div className="p-8">Group not found</div>;

  return (
    <div className="flex h-full bg-white">
      {/* Main Content (Left) */}
      <div className="flex-1 flex flex-col border-r">
        <div className="flex justify-between items-center p-4 bg-[#e2ebf2] border-b">
          <h1 className="text-lg font-semibold flex items-center gap-2">
            <span className="text-green-600">✓</span> {group.name}
          </h1>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" onClick={() => navigate("/groups")}><ArrowLeft className="h-5 w-5" /></Button>
            <Button variant="ghost" size="icon" onClick={() => refetch()}><RefreshCw className="h-5 w-5" /></Button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="border rounded-md shadow-sm p-6">
              <h2 className="text-xl font-semibold mb-4">{group.name}</h2>
              <p className="text-gray-500 mb-2">Group ID: {group.id}</p>
              <p className="text-gray-500">Created: {new Date(group.createdAt).toLocaleString()}</p>
              <p className="text-gray-500">Members: {group.members?.length || 0}</p>
            </div>
          )}

          {/* TAB 2: MEMBERS */}
          {activeTab === "members" && (
            <div className="border rounded-md shadow-sm">
              <div className="bg-[#0b3b60] text-white px-4 py-3 font-semibold text-sm flex justify-between">
                <span>Members</span>
                <span className="bg-white/20 px-2 rounded-full text-xs">{group.members?.length || 0}</span>
              </div>
              <table className="w-full text-sm text-slate-700">
                <thead className="bg-[#e8ecf1] border-b text-left text-gray-600">
                  <tr>
                    <th className="px-4 py-3 w-10"><input type="checkbox" /></th>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Username</th>
                    <th className="px-4 py-3">Reg. Date</th>
                    <th className="px-4 py-3">Active</th>
                  </tr>
                </thead>
                <tbody>
                  {group.members?.map((m: any) => (
                    <tr key={m.userId} className="border-b hover:bg-gray-50">
                      <td className="px-4 py-4"><input type="checkbox" /></td>
                      <td className="px-4 py-4 text-blue-600 font-medium">{m.user?.email.split("@")[0]}</td>
                      <td className="px-4 py-4">{m.user?.email.split("@")[0]}</td>
                      <td className="px-4 py-4">{new Date(m.user?.createdAt).toLocaleString()}</td>
                      <td className="px-4 py-4"><Check className="h-4 w-4 text-green-600" /></td>
                    </tr>
                  ))}
                  {group.members?.length === 0 && (
                    <tr><td colSpan={5} className="p-8 text-center text-gray-500">No members in this group.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* TAB 3: ACCESS CONTROL */}
          {activeTab === "access" && (
            <div className="border rounded-md shadow-sm">
              <div className="bg-[#0b3b60] text-white px-4 py-3 font-semibold text-sm">Access Control</div>
              <table className="w-full text-sm text-slate-700">
                <thead className="bg-[#e8ecf1] border-b text-left text-gray-600">
                  <tr>
                    <th className="px-4 py-3 w-10"><input type="checkbox" /></th>
                    <th className="px-4 py-3">Uri</th>
                    <th className="px-4 py-3 text-center">Can Create</th>
                    <th className="px-4 py-3 text-center">Can Read</th>
                    <th className="px-4 py-3 text-center">Can Update</th>
                    <th className="px-4 py-3 text-center">Can Delete</th>
                  </tr>
                </thead>
                <tbody>
                  {group.permissions?.map((p: any) => (
                    <tr key={p.id} className="border-b hover:bg-gray-50">
                      <td className="px-4 py-4"><input type="checkbox" /></td>
                      <td className="px-4 py-4 font-medium">{p.uri}</td>
                      <td className="px-4 py-4 text-center">
                        <div className={`h-5 w-10 mx-auto rounded-full relative ${p.canCreate ? 'bg-pink-500' : 'bg-gray-300'}`}>
                          <div className={`absolute top-0.5 h-4 w-4 rounded-full bg-white ${p.canCreate ? 'right-0.5' : 'left-0.5'}`}></div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <div className={`h-5 w-10 mx-auto rounded-full relative ${p.canRead ? 'bg-pink-500' : 'bg-gray-300'}`}>
                          <div className={`absolute top-0.5 h-4 w-4 rounded-full bg-white ${p.canRead ? 'right-0.5' : 'left-0.5'}`}></div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <div className={`h-5 w-10 mx-auto rounded-full relative ${p.canUpdate ? 'bg-pink-500' : 'bg-gray-300'}`}>
                          <div className={`absolute top-0.5 h-4 w-4 rounded-full bg-white ${p.canUpdate ? 'right-0.5' : 'left-0.5'}`}></div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <div className={`h-5 w-10 mx-auto rounded-full relative ${p.canDelete ? 'bg-pink-500' : 'bg-gray-300'}`}>
                          <div className={`absolute top-0.5 h-4 w-4 rounded-full bg-white ${p.canDelete ? 'right-0.5' : 'left-0.5'}`}></div>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {group.permissions?.length === 0 && (
                    <tr><td colSpan={6} className="p-8 text-center text-gray-500">No access control records.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="w-64 bg-[#0b3b60] text-white flex flex-col">
        <div className="p-6 border-b border-white/10">
          <h2 className="text-xl font-semibold">{group.name}</h2>
        </div>
        
        <div className="flex flex-col py-2">
          <button
            onClick={() => setActiveTab("overview")}
            className={`flex items-center gap-3 text-left px-6 py-3 text-sm transition-colors ${activeTab === "overview" ? "bg-green-600 font-medium" : "hover:bg-white/10"}`}
          >
            <span className="text-lg">ℹ️</span> Overview
          </button>
          <button
            onClick={() => setActiveTab("members")}
            className={`flex items-center justify-between px-6 py-3 text-sm transition-colors ${activeTab === "members" ? "bg-green-600 font-medium" : "hover:bg-white/10"}`}
          >
            <div className="flex items-center gap-3"><Users className="h-4 w-4" /> Members</div>
            <span className="bg-white/20 text-white px-2 py-0.5 rounded-full text-xs">{group.members?.length || 0}</span>
          </button>
          <button
            onClick={() => setActiveTab("access")}
            className={`flex items-center gap-3 text-left px-6 py-3 text-sm transition-colors ${activeTab === "access" ? "bg-green-600 font-medium" : "hover:bg-white/10"}`}
          >
            <Key className="h-4 w-4" /> Access Control
          </button>
        </div>
      </div>
    </div>
  );
}