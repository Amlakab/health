import SettingsUniversalPage from "../admin/SettingsUniversalPage";
export default function PriceManagement() {
  return <SettingsUniversalPage 
    title="Price Management"
    endpoint="/settings/price-managements"
    queryKey="priceManagements"
    columns={[{ key: "name", label: "Name" }, { key: "priceType", label: "Price Type" }, { key: "status", label: "Status" }]}
    fields={[
      { key: "name", label: "Name *" },
      { key: "priceType", label: "Price Type *" },
      { key: "feeType", label: "Fee Type" },
      { key: "minimumPrice", label: "Minimum Price *", type: "number" },
      { key: "value", label: "Value *", type: "number" }
    ]}
  />;
}