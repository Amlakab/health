import SettingsUniversalPage from "../admin/SettingsUniversalPage";
export default function Banks() {
  return <SettingsUniversalPage 
    title="Banks"
    endpoint="/settings/banks"
    queryKey="banks"
    columns={[{ key: "name", label: "Name" }]}
    fields={[{ key: "name", label: "Name *" }]}
  />;
}