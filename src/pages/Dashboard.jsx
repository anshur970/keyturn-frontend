import React from "react";
import PageScaffold from "../ui/PageScaffold";
import { useSelector } from "react-redux";
import { Car, CalendarClock, AlertTriangle, Receipt } from "lucide-react";

function Kpi({ title, value, Icon }) {
  return (
    <div className="rounded-xl border bg-white p-4 flex items-center justify-between">
      <div>
        <div className="text-sm text-gray-500">{title}</div>
        <div className="mt-1 text-2xl font-semibold text-gray-900">{value}</div>
      </div>
      <div className="h-10 w-10 rounded-lg bg-gray-50 grid place-items-center text-gray-600">
        <Icon size={18} />
      </div>
    </div>
  );
}

export default function Dashboard() {
  const fleet = useSelector((s) => s.fleet.vehicles);
  const reservations = useSelector((s) => s.reservations.reservations);
  const damages = useSelector((s) => s.damageReports.reports);
  const invoices = useSelector((s) => s.invoices.invoices);

  const available = fleet.filter((v) => v.status === "available").length;
  const openDamages = damages.filter((d) => d.status === "open").length;
  const unpaid = invoices.filter((i) => i.status === "unpaid").length;

  return (
    <div className="space-y-5">
      <PageScaffold title="Dashboard" subtitle="Overview of fleet operations and activity." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi title="Vehicles" value={fleet.length} Icon={Car} />
        <Kpi title="Available" value={available} Icon={Car} />
        <Kpi title="Reservations" value={reservations.length} Icon={CalendarClock} />
        <Kpi title="Open Damages" value={openDamages} Icon={AlertTriangle} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border bg-white p-4">
          <div className="font-semibold text-gray-900">Recent Reservations</div>
          <div className="mt-3 space-y-3">
            {reservations.slice(0, 5).map((r) => (
              <div key={r.id} className="flex items-center justify-between rounded-lg border p-3">
                <div>
                  <div className="font-medium text-gray-900">{r.customerName}</div>
                  <div className="text-sm text-gray-500">{r.vehicleName} • {r.startDate} → {r.endDate}</div>
                </div>
                <div className="text-sm text-gray-600">{r.status}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border bg-white p-4">
          <div className="font-semibold text-gray-900">Invoices</div>
          <div className="mt-2 text-sm text-gray-500">Unpaid: <span className="font-semibold text-gray-900">{unpaid}</span></div>
          <div className="mt-4 space-y-3">
            {invoices.slice(0, 5).map((i) => (
              <div key={i.id} className="flex items-center justify-between rounded-lg border p-3">
                <div>
                  <div className="font-medium text-gray-900">{i.number}</div>
                  <div className="text-sm text-gray-500">{i.customer}</div>
                </div>
                <div className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                  <Receipt size={16} className="text-gray-400" /> ${i.amount}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
