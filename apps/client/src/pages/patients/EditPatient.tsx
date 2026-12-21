import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import api from "../../api/axiosClient";

export default function EditPatient() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  // 1. Fetch the existing patient data
  const { data: patient, isLoading } = useQuery({
    queryKey: ["patient", id],
    queryFn: async () => {
      const res = await api.get(`/patients/${id}`);
      return res.data.data;
    },
    enabled: !!id,
  });

  // 2. Pre-fill the form when data arrives
  useEffect(() => {
    if (patient) {
      // Split fullName back into parts for the form
      const nameParts = (patient.fullName || "").split(" ");
      const firstName = nameParts[0] || "";
      const middleName = nameParts.length > 2 ? nameParts[1] : "";
      const lastName = nameParts.length > 2 ? nameParts.slice(2).join(" ") : (nameParts[1] || "");

      reset({
        firstName,
        middleName,
        lastName,
        gender: patient.gender,
        dateOfBirth: patient.dateOfBirth ? patient.dateOfBirth.split("T")[0] : "",
        email: patient.user?.email || "",
        maritalStatus: patient.maritalStatus || "",
        occupation: patient.occupation || "",
        addressLine1: patient.addressLine1 || "",
        emergencyName: patient.emergencyContacts?.[0]?.name || "",
        emergencyRelationship: patient.emergencyContacts?.[0]?.relationship || "",
        emergencyPhone: patient.emergencyContacts?.[0]?.phone || "",
      });
    }
  }, [patient, reset]);

  // 3. Mutation to update the patient
  const updateMutation = useMutation({
    mutationFn: async (data: any) => {
      // Combine names again for the backend
      const fullName = [data.firstName, data.middleName, data.lastName].filter(Boolean).join(" ");
      
      const payload = {
        fullName,
        gender: data.gender,
        dateOfBirth: data.dateOfBirth,
        maritalStatus: data.maritalStatus,
        occupation: data.occupation,
        addressLine1: data.addressLine1,
      };

      return api.patch(`/patients/${id}`, payload);
    },
    onSuccess: () => {
      toast.success("Patient updated successfully");
      queryClient.invalidateQueries({ queryKey: ["patients"] });
      queryClient.invalidateQueries({ queryKey: ["patient", id] });
      navigate("/patients");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to update patient");
    }
  });

  const onSubmit = (data: any) => {
    updateMutation.mutate(data);
  };

  if (isLoading) {
    return <div className="p-8 text-center text-gray-500">Loading patient data...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6 bg-slate-50 min-h-screen">
      
      {/* Header */}
      <div className="flex items-center gap-4 mb-6 bg-white p-4 rounded-lg shadow-sm border">
        <button onClick={() => navigate("/patients")} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="h-5 w-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-semibold text-gray-800 flex items-center gap-2">
          <span className="text-blue-600">✎</span> Edit Patient Profile
        </h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        
        {/* SECTION 1: Basic Information */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Basic Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">First Name <span className="text-red-500">*</span></label>
              <Input {...register("firstName", { required: true })} />
              {errors.firstName && <span className="text-red-500 text-xs">First name is required</span>}
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Middle Name <span className="text-red-500">*</span></label>
              <Input {...register("middleName", { required: true })} />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Last Name</label>
              <Input {...register("lastName")} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Gender <span className="text-red-500">*</span></label>
              <select {...register("gender", { required: true })} className="w-full border border-gray-300 rounded-md p-2 text-sm outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
            <div className="space-y-1 md:col-span-3">
              <label className="text-sm font-medium text-gray-700">Date of Birth</label>
              <Input type="date" {...register("dateOfBirth")} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Email</label>
              <Input type="email" {...register("email")} disabled className="bg-gray-100 text-gray-500" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Marital Status</label>
              <select {...register("maritalStatus")} className="w-full border border-gray-300 rounded-md p-2 text-sm outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">Select Status</option>
                <option value="Single">Single</option>
                <option value="Married">Married</option>
                <option value="Divorced">Divorced</option>
                <option value="Widowed">Widowed</option>
              </select>
            </div>
          </div>
        </div>

        {/* SECTION 2: Address */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Address Details</h2>
          <div className="grid grid-cols-1 gap-6">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Full Address</label>
              <Input {...register("addressLine1")} placeholder="Enter full address" />
            </div>
          </div>
        </div>

        {/* SECTION 3: Emergency Contact (Read Only for now) */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Emergency Contact</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Contact Name</label>
              <Input {...register("emergencyName")} disabled className="bg-gray-100 text-gray-500" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Relationship</label>
              <Input {...register("emergencyRelationship")} disabled className="bg-gray-100 text-gray-500" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Phone Number</label>
              <Input {...register("emergencyPhone")} disabled className="bg-gray-100 text-gray-500" />
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-2">To edit emergency contacts, manage them from the patient's detail page.</p>
        </div>

        {/* SECTION 4: Personal Info */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Personal Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Occupation</label>
              <Input {...register("occupation")} placeholder="Enter occupation" />
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-end gap-4 bg-white p-4 rounded-lg shadow-sm border sticky bottom-0">
          <Button type="button" variant="outline" onClick={() => navigate("/patients")} className="px-8 text-gray-600">
            Cancel
          </Button>
          <Button type="submit" disabled={updateMutation.isPending} className="px-8 bg-blue-600 hover:bg-blue-700 text-white">
            {updateMutation.isPending ? "Updating..." : "Save Changes"}
          </Button>
        </div>

      </form>
    </div>
  );
}