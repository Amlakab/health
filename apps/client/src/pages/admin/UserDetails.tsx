import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { Button } from "../../components/ui/button";
import api from "../../api/axiosClient";

export default function UserDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");

  const { data: user } = useQuery({
    queryKey: ["user", id],
    queryFn: async () => (await api.get(`/users/${id}`)).data.data,
    enabled: !!id,
  });

  if (!user) return <div className="p-8">Loading...</div>;

  return (
    <div className="flex h-full bg-white">
      {/* Main Content Area (Left) */}
      <div className="flex-1 flex flex-col border-r">
        <div className="flex justify-between items-center p-4 bg-[#e2ebf2] border-b">
          <h1 className="text-lg font-semibold flex items-center gap-2"><span className="text-green-600">✓</span> Overview</h1>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" onClick={() => navigate("/users")}><ArrowLeft className="h-5 w-5" /></Button>
            <Button variant="ghost" size="icon"><RefreshCw className="h-5 w-5" /></Button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto">
          {activeTab === "overview" && (
            <div className="grid grid-cols-2 gap-6">
              <div className="border rounded-md shadow-sm">
                <div className="bg-[#0b3b60] text-white px-4 py-3 font-semibold text-sm">Basic Details</div>
                <div className="p-4 space-y-3 text-sm">
                  <div><div className="text-gray-500 text-xs">username</div><div>{user.email.split("@")[0]}</div></div>
                  <div><div className="text-gray-500 text-xs">name</div><div>{user.email.split("@")[0]}</div></div>
                  <div><div className="text-gray-500 text-xs">email</div><div>{user.email}</div></div>
                  <div><div className="text-gray-500 text-xs">disabled</div><div>false</div></div>
                  <div><div className="text-gray-500 text-xs">Registration date</div><div>{new Date(user.createdAt).toLocaleString()}</div></div>
                  <div><div className="text-gray-500 text-xs">sysadmin</div><div>{user.role === "ADMIN" ? "true" : "false"}</div></div>
                </div>
                <div className="flex border-t">
                  <button className="flex-1 py-2 text-sm font-medium hover:bg-gray-50 border-r">Edit</button>
                  <button className="flex-1 py-2 text-sm font-medium hover:bg-gray-50">🔑 Reset Password</button>
                </div>
              </div>

              <div className="border rounded-md shadow-sm h-48">
                <div className="bg-[#0b3b60] text-white px-4 py-3 font-semibold text-sm">2 Factor Authentication</div>
                <div className="p-4 flex justify-end">
                  <button className="px-4 py-1 border rounded text-sm hover:bg-gray-50">Enable</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sidebar (Right) */}
      <div className="w-64 bg-[#0b3b60] text-white flex flex-col">
        <div className="p-6 border-b border-white/10">
          <h2 className="text-lg font-semibold">User Details</h2>
          <div className="text-sm mt-1">{user.email.split("@")[0]}</div>
          <div className="text-xs text-gray-300 mt-1">Last login</div>
          <div className="text-xs text-gray-300">{new Date(user.createdAt).toLocaleString()}</div>
        </div>
        <div className="flex flex-col py-2">
          {[
            { id: "overview", label: "Overview" },
            { id: "groups", label: "Groups" },
            { id: "access", label: "Access Control" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`text-left px-6 py-3 text-sm transition-colors ${activeTab === item.id ? "bg-green-600 font-medium" : "hover:bg-white/10"}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}