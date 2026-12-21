import SettingsUniversalPage from "../admin/SettingsUniversalPage";
export default function Rooms() {
  return <SettingsUniversalPage 
    title="Rooms"
    endpoint="/settings/rooms"
    queryKey="rooms"
    columns={[{ key: "roomNo", label: "Room No" }, { key: "ward", label: "Ward" }, { key: "status", label: "Status" }]}
    fields={[
      { key: "roomNo", label: "Room Number *" },
      { key: "ward", label: "Ward" },
      { key: "status", label: "Status *", type: "select", options: ["Empty", "Occupied"] }
    ]}
  />;
}