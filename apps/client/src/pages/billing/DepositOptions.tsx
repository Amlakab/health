import SettingsUniversalPage from "../admin/SettingsUniversalPage";
export default function DepositOptions() {
  return <SettingsUniversalPage 
    title="Deposit Options"
    endpoint="/settings/deposit-options"
    queryKey="depositOptions"
    columns={[{ key: "name", label: "Name" }, { key: "amount", label: "Amount" }]}
    fields={[
      { key: "name", label: "Name *" },
      { key: "amount", label: "Amount *", type: "number" }
    ]}
  />;
}