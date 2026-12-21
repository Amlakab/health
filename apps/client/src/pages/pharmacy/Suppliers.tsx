import SettingsUniversalPage from "../admin/SettingsUniversalPage";
export default function Suppliers() {
  return <SettingsUniversalPage 
    title="Supplier"
    endpoint="/settings/suppliers"
    queryKey="suppliers"
    columns={[
      { key: "name", label: "Name" }, 
      { key: "email", label: "Email" }, 
      { key: "address", label: "Address" }, 
      { key: "status", label: "Status" }
    ]}
    fields={[
      { key: "name", label: "Name *" },
      { key: "tinNumber", label: "TIN number *" },
      { key: "phone1", label: "Phone number 1 *" },
      { key: "phone2", label: "Phone number 2" },
      { key: "phone3", label: "Phone number 3" },
      { key: "email", label: "Email" },
      { key: "address", label: "Address" }
    ]}
  />;
}