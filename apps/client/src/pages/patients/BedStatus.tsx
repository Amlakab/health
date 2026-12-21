import { Card, CardContent } from "../../components/ui/card";
import { Skeleton } from "../../components/primitives/Skeleton";
import { useBedStatus } from "../../hooks/queries/useBedManagement";

export default function BedStatus() {
  const { data, isLoading } = useBedStatus();

  if (isLoading) return <div className="p-4"><Skeleton className="h-64" /></div>;

  const counters = (data as any)?.counters ?? {};
  const wards: any[] = (data as any)?.wards ?? [];

  return (
    <div className="space-y-4 p-4">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        <Card><CardContent className="p-3 text-sm">Total Bed: <b>{counters.total ?? 0}</b></CardContent></Card>
        <Card><CardContent className="p-3 text-sm text-green-700">Free: <b>{counters.free ?? 0}</b></CardContent></Card>
        <Card><CardContent className="p-3 text-sm text-amber-700">Taken: <b>{counters.taken ?? 0}</b></CardContent></Card>
        <Card><CardContent className="p-3 text-sm text-gray-700">Maintenance: <b>{counters.maintenance ?? 0}</b></CardContent></Card>
        <Card><CardContent className="p-3 text-sm text-gray-700">Inactive: <b>{counters.inactive ?? 0}</b></CardContent></Card>
      </div>

      <h2 className="text-lg font-semibold">Wards</h2>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {wards.map((w) => (
          <Card key={w.id} className="bg-slate-900 text-white">
            <CardContent className="p-4 text-sm">
              <div className="mb-1 font-semibold">{w.name}</div>
              <div>Available — {w.free}</div>
              <div>Occupied — {w.taken}</div>
              <div>Maintenance — {w.maintenance}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}