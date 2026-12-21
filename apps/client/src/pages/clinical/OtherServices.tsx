import SettingsUniversalPage from "../admin/SettingsUniversalPage";
export default function OtherServices() {
  return <SettingsUniversalPage 
    title="Other Services"
    endpoint="/settings/other-services"
    queryKey="otherServices"
    columns={[{ key: "name", label: "Name" }, { key: "remark", label: "Remark" }, { key: "price", label: "Price" }]}
    fields={[
      { key: "name", label: "Name *" },
      { key: "remark", label: "Remark" },
      { key: "price", label: "Price *", type: "number" },
      { key: "vatStatus", label: "Vat Status *", type: "select", options: ["Yes", "No"] }
    ]}
  />;
}