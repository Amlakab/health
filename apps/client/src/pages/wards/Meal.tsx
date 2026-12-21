import SettingsUniversalPage from "../admin/SettingsUniversalPage";
export default function Meal() {
  return <SettingsUniversalPage 
    title="Meal"
    endpoint="/settings/meals"
    queryKey="meals"
    columns={[{ key: "name", label: "Name" }, { key: "price", label: "Price" }, { key: "description", label: "Description" }, { key: "status", label: "Status" }]}
    fields={[
      { key: "name", label: "Name *" },
      { key: "price", label: "Price *", type: "number" },
      { key: "description", label: "Description" }
    ]}
  />;
}