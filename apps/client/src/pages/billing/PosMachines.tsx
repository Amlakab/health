import SettingsUniversalPage from "../admin/SettingsUniversalPage";
export default function PosMachines() {
  return <SettingsUniversalPage 
    title="POS Machines"
    endpoint="/settings/pos-machines"
    queryKey="posMachines"
    columns={[{ key: "name", label: "Name" }, { key: "mrc", label: "MRC" }, { key: "addedDate", label: "Added Date" }]}
    fields={[
      { key: "name", label: "Name *" },
      { key: "mrc", label: "MRC *" }
    ]}
  />;
}