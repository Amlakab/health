import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useRegisterPatient } from "../../hooks/mutations/usePatientMutations";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { ArrowLeft } from "lucide-react";

export default function PatientRegistration() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const mutation = useRegisterPatient();
  const navigate = useNavigate();

  const onSubmit = (data: any) => {
    mutation.mutate(data, {
      onSuccess: () => {
        toast.success("Patient registered successfully");
        navigate("/patients");
      },
      onError: (error: any) => {
        toast.error(error.response?.data?.message || "Failed to register patient");
      }
    });
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-slate-50 min-h-screen">
      
      {/* Header */}
      <div className="flex items-center gap-4 mb-6 bg-white p-4 rounded-lg shadow-sm border">
        <button onClick={() => navigate("/patients")} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="h-5 w-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-semibold text-gray-800 flex items-center gap-2">
          <span className="text-blue-600">+</span> New Patient Registration
        </h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        
        {/* SECTION 1: Basic Information */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Basic Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">First Name <span className="text-red-500">*</span></label>
              <Input {...register("firstName", { required: true })} placeholder="Enter first name" />
              {errors.firstName && <span className="text-red-500 text-xs">First name is required</span>}
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Middle Name <span className="text-red-500">*</span></label>
              <Input {...register("middleName", { required: true })} placeholder="Enter middle name" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Last Name</label>
              <Input {...register("lastName")} placeholder="Enter last name" />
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
              {errors.gender && <span className="text-red-500 text-xs">Gender is required</span>}
            </div>
            <div className="space-y-1 md:col-span-3">
              <label className="text-sm font-medium text-gray-700">Date of Birth</label>
              <Input type="date" {...register("dateOfBirth")} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Email</label>
              <Input type="email" {...register("email")} placeholder="Enter email address" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Patient SMS Type <span className="text-red-500">*</span></label>
              <select {...register("smsType")} className="w-full border border-gray-300 rounded-md p-2 text-sm outline-none focus:ring-2 focus:ring-blue-500">
                <option value="All Sms">All Sms</option>
                <option value="No Sms">No Sms</option>
              </select>
            </div>
            <div className="space-y-1 flex flex-col justify-end pb-2">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" {...register("isCredit")} className="h-5 w-10 rounded-full appearance-none bg-gray-200 checked:bg-blue-600 relative cursor-pointer before:content-[''] before:absolute before:h-4 before:w-4 before:bg-white before:rounded-full before:top-0.5 before:left-0.5 checked:before:translate-x-5 before:transition-transform" />
                <span className="text-sm font-medium text-gray-700">Is Credit</span>
              </label>
            </div>
          </div>
        </div>

        {/* SECTION 2: Additional Info */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Additional Info</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Educational Status</label>
              <select {...register("educationalStatus")} className="w-full border border-gray-300 rounded-md p-2 text-sm outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">Select Status</option>
                <option value="None">None</option>
                <option value="Primary">Primary</option>
                <option value="Secondary">Secondary</option>
                <option value="College">College</option>
                <option value="University">University</option>
              </select>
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

        {/* SECTION 3: Guardian Information */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Guardian Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Guardian Name</label>
              <Input {...register("guardianName")} placeholder="Enter guardian name" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Guardian Relationship</label>
              <Input {...register("guardianRelationship")} placeholder="e.g. Father, Mother, Spouse" />
            </div>
          </div>
        </div>

        {/* SECTION 4: Address */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Address Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">State / Region <span className="text-red-500">*</span></label>
              <Input {...register("state", { required: true })} placeholder="Enter state" />
              {errors.state && <span className="text-red-500 text-xs">State is required</span>}
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Subcity</label>
              <Input {...register("subcity")} placeholder="Enter subcity" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Wereda</label>
              <Input {...register("wereda")} placeholder="Enter wereda" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Kebele</label>
              <Input {...register("kebele")} placeholder="Enter kebele" />
            </div>
            <div className="space-y-1 md:col-span-2">
              <label className="text-sm font-medium text-gray-700">House Number</label>
              <Input {...register("houseNumber")} placeholder="Enter house number" />
            </div>
          </div>
        </div>

        {/* SECTION 5: Emergency Contact */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Emergency Contact</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Contact Name <span className="text-red-500">*</span></label>
              <Input {...register("emergencyName", { required: true })} placeholder="Enter contact name" />
              {errors.emergencyName && <span className="text-red-500 text-xs">Required</span>}
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Relationship</label>
              <Input {...register("emergencyRelationship")} placeholder="e.g. Brother, Sister" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Phone Number</label>
              <Input {...register("emergencyPhone")} placeholder="e.g. 0911 123 456" />
            </div>
          </div>
        </div>

        {/* SECTION 6: Personal Info */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Personal Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Occupation</label>
              <Input {...register("occupation")} placeholder="Enter occupation" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">TIN Number</label>
              <Input {...register("tin")} placeholder="Enter TIN" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Language</label>
              <Input {...register("language")} placeholder="e.g. English, Amharic" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Source</label>
              <Input {...register("source")} placeholder="e.g. Walk-in, Referral" />
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-end gap-4 bg-white p-4 rounded-lg shadow-sm border sticky bottom-0">
          <Button type="button" variant="outline" onClick={() => navigate("/patients")} className="px-8 text-gray-600">
            Cancel
          </Button>
          <Button type="submit" disabled={mutation.isPending} className="px-8 bg-blue-600 hover:bg-blue-700 text-white">
            {mutation.isPending ? "Saving..." : "Save Patient"}
          </Button>
        </div>

      </form>
    </div>
  );
}