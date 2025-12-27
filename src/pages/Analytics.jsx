import React, { useMemo } from "react";
import PageScaffold from "../ui/PageScaffold";
import { useSelector } from "react-redux";

function Bar({ value }) {
  return <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden"><div className="h-full bg-blue-600" style={{ width: `${value}%` }} /></div>;
}

export default function Analytics() {
  const fleet = useSelector((s) => s.fleet.vehicles);
  const reservations = useSelector((s) => s.reservations.reservations);
  const invoices = useSelector((s) => s.invoices.invoices);

  const totals = useMemo(() => {
    const revenue = invoices.reduce((sum, i) => sum + (i.status === "paid" ? i.amount : 0), 0);
    const rentedCount = fleet.filter((v) => v.status === "rented").length;
    return { revenue, rentedCount };
  }, [fleet, invoices]);

  const topByPrice = useMemo(() => {
    return [...fleet].sort((a, b) => b.pricePerDay - a.pricePerDay).slice(0, 5);
  }, [fleet]);

  return (
    <div className="space-y-5">
      <PageScaffold title="Analytics" subtitle="High-level operational insights." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border bg-white p-4">
          <div className="text-sm text-gray-500">Paid Revenue</div>
          <div className="mt-1 text-2xl font-semibold text-gray-900">${totals.revenue}</div>
        </div>
        <div className="rounded-xl border bg-white p-4">
          <div className="text-sm text-gray-500">Active Reservations</div>
          <div className="mt-1 text-2xl font-semibold text-gray-900">
            {reservations.filter((r) => r.status === "active" || r.status === "extended").length}
          </div>
        </div>
        <div className="rounded-xl border bg-white p-4">
          <div className="text-sm text-gray-500">Currently Rented</div>
          <div className="mt-1 text-2xl font-semibold text-gray-900">{totals.rentedCount}</div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border bg-white p-4">
          <div className="font-semibold text-gray-900">Top Vehicles (Price/day)</div>
          <div className="mt-4 space-y-3">
            {topByPrice.map((v) => {
              const pct = Math.min(100, Math.round((v.pricePerDay / (topByPrice[0]?.pricePerDay || 1)) * 100));
              return (
                <div key={v.id} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <div className="text-gray-900 font-medium">{v.name}</div>
                    <div className="text-gray-700 font-semibold">${v.pricePerDay}</div>
                  </div>
                  <Bar value={pct} />
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border bg-white p-4">
          <div className="font-semibold text-gray-900">Status Mix</div>
          <div className="mt-4 space-y-3 text-sm">
            {["available", "rented", "maintenance"].map((s) => {
              const n = fleet.filter((v) => v.status === s).length;
              const pct = fleet.length ? Math.round((n / fleet.length) * 100) : 0;
              return (
                <div key={s} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="text-gray-700">{s}</div>
                    <div className="text-gray-900 font-semibold">{pct}%</div>
                  </div>
                  <Bar value={pct} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
