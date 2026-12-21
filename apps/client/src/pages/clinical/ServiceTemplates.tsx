import SettingsUniversalPage from "../admin/SettingsUniversalPage";
export default function ServiceTemplates() {
  return <SettingsUniversalPage 
    title="Service Template Manager"
    endpoint="/settings/service-templates"
    queryKey="serviceTemplates"
    columns={[{ key: "name", label: "Name" }, { key: "description", label: "Description" }]}
    fields={[
      { key: "name", label: "Name *" },
      { key: "description", label: "Description" }
    ]}
  />;
}