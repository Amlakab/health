import SettingsUniversalPage from "../admin/SettingsUniversalPage";
export default function RiskFactors() {
  return <SettingsUniversalPage 
    title="Risk Factor Options"
    endpoint="/settings/risk-factors"
    queryKey="riskFactors"
    columns={[{ key: "name", label: "Name" }]}
    fields={[{ key: "name", label: "Name *" }]}
  />;
}