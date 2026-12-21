import SettingsUniversalPage from "../admin/SettingsUniversalPage";
export default function ProcedureTypes() {
  return <SettingsUniversalPage 
    title="Procedure Types"
    endpoint="/settings/procedure-types"
    queryKey="procedureTypes"
    columns={[{ key: "name", label: "Name" }, { key: "type", label: "Type" }]}
    fields={[
      { key: "name", label: "Name *" },
      { key: "type", label: "Type *" }
    ]}
  />;
}