import SettingsUniversalPage from "../admin/SettingsUniversalPage";
export default function Machines() {
  return <SettingsUniversalPage 
    title="Machines"
    endpoint="/settings/machines"
    queryKey="machines"
    columns={[{ key: "name", label: "Name" }, { key: "machineCode", label: "Machine Code" }, { key: "orderType", label: "Order Type" }, { key: "status", label: "Status" }]}
    fields={[
      { key: "name", label: "Name *" },
      { key: "machineCode", label: "Machine Code *" },
      { key: "orderType", label: "Order Type" }
    ]}
  />;
}