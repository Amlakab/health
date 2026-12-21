import SettingsUniversalPage from "../admin/SettingsUniversalPage";
export default function DialysisMachine() {
  return <SettingsUniversalPage 
    title="Dialysis Machine"
    endpoint="/settings/dialysis-machines"
    queryKey="dialysisMachines"
    columns={[{ key: "serialNo", label: "Serial No" }, { key: "machineNo", label: "Machine No" }, { key: "status", label: "Status" }]}
    fields={[
      { key: "serialNo", label: "Serial No *" },
      { key: "machineNo", label: "Machine No *" }
    ]}
  />;
}