import SettingsUniversalPage from "../admin/SettingsUniversalPage";
export default function AllergySettings() {
  return <SettingsUniversalPage 
    title="Allergy"
    endpoint="/settings/allergies"
    queryKey="allergies"
    columns={[{ key: "allergyType", label: "Type" }, { key: "name", label: "Name" }, { key: "medicine", label: "Medicine" }]}
    fields={[
      { key: "allergyType", label: "Allergy Type *" },
      { key: "name", label: "Name *" },
      { key: "medicine", label: "Medicine *" }
    ]}
  />;
}