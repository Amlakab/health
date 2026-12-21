import SettingsUniversalPage from "../admin/SettingsUniversalPage";
export default function PlaneOfCare() {
  return <SettingsUniversalPage 
    title="Plane of Care"
    endpoint="/settings/plane-of-care"
    queryKey="planeOfCare"
    columns={[{ key: "name", label: "Name" }, { key: "description", label: "Description" }]}
    fields={[
      { key: "name", label: "Name *" },
      { key: "description", label: "Description" }
    ]}
  />;
}