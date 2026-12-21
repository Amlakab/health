import SettingsUniversalPage from "../admin/SettingsUniversalPage";
export default function ChiefComplaints() {
  return <SettingsUniversalPage 
    title="Chief Compliant Options"
    endpoint="/settings/chief-complaints"
    queryKey="chiefComplaints"
    columns={[{ key: "name", label: "Name" }]}
    fields={[{ key: "name", label: "Name *" }]}
  />;
}