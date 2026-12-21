import SettingsUniversalPage from "../admin/SettingsUniversalPage";
export default function MarkupPrices() {
  return <SettingsUniversalPage 
    title="Markup Price"
    endpoint="/settings/markup-prices"
    queryKey="markupPrices"
    columns={[{ key: "name", label: "Name" }, { key: "percentage", label: "Percentage" }]}
    fields={[
      { key: "name", label: "Name *" },
      { key: "percentage", label: "Percentage *", type: "number" }
    ]}
  />;
}