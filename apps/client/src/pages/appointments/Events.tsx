// importing file in pages/patients/, pages/wards/, etc.
import SettingsUniversalPage from "../admin/SettingsUniversalPage";
export default function Events() {
  return <SettingsUniversalPage 
    title="Events"
    endpoint="/settings/events"
    queryKey="events"
    columns={[{ key: "name", label: "Name" }, { key: "description", label: "Description" }]}
    fields={[
      { key: "name", label: "Name *" },
      { key: "description", label: "Description" },
      { key: "date", label: "Date *" }
    ]}
  />;
}