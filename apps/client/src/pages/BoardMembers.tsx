import SettingsUniversalPage from "./SettingsUniversalPage";
export default function BoardMembers() {
  return <SettingsUniversalPage 
    title="Board members"
    endpoint="/settings/board-members"
    queryKey="boardMembers"
    columns={[{ key: "name", label: "Name" }, { key: "type", label: "Member Type" }]}
    fields={[
      { key: "name", label: "Name *" },
      { key: "type", label: "Board Member Type *" }
    ]}
  />;
}