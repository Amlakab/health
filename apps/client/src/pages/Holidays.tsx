import SettingsUniversalPage from "./SettingsUniversalPage";
export default function Holidays() {
  return <SettingsUniversalPage 
    title="Holiday"
    endpoint="/settings/holidays"
    queryKey="holidays"
    columns={[{ key: "name", label: "Name" }, { key: "date", label: "Date" }]}
    fields={[
      { key: "name", label: "Name *" },
      { key: "date", label: "Date *" }
    ]}
  />;
}