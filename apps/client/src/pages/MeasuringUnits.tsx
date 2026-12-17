import SettingsUniversalPage from "./SettingsUniversalPage";
export default function MeasuringUnits() {
  return <SettingsUniversalPage 
    title="Measuring Units"
    endpoint="/settings/measuring-units"
    queryKey="measuringUnits"
    columns={[{ key: "unit", label: "Unit" }]}
    fields={[{ key: "unit", label: "Unit *" }]}
  />;
}