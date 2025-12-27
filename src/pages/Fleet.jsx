import React, { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addVehicle, removeVehicle, setFleetFilter } from "../redux/slices/fleetSlice";
import FleetFilters from "../ui/FleetFilters";
import VehicleCard from "../ui/VehicleCard";
import AddVehicleModal from "../ui/AddVehicleModal";

export default function Fleet() {
  const dispatch = useDispatch();
  const { vehicles, filters } = useSelector((s) => s.fleet);
  const [open, setOpen] = useState(false);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(vehicles.map((v) => v.category)));
    return ["all", ...cats];
  }, [vehicles]);

  const filtered = useMemo(() => {
    const q = (filters.q || "").toLowerCase();
    return vehicles.filter((v) => {
      const okQ =
        (v.name + v.license + v.color + v.category).toLowerCase().includes(q);
      const okS = filters.status === "all" ? true : v.status === filters.status;
      const okC = filters.category === "all" ? true : v.category === filters.category;
      return okQ && okS && okC;
    });
  }, [vehicles, filters]);

  return (
    <div className="space-y-5">
      {/* Page header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Fleet Management</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your fleet of rental vehicles, track maintenance, and monitor availability.
          </p>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          <span className="text-lg leading-none">＋</span> Add Vehicle
        </button>
      </div>

      {/* Filters bar */}
      <FleetFilters
        filters={filters}
        categories={categories}
        onChange={(key, value) => dispatch(setFleetFilter({ key, value }))}
      />

      {/* Cards grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((v) => (
          <VehicleCard
            key={v.id}
            v={v}
            onDelete={() => dispatch(removeVehicle(v.id))}
          />
        ))}
      </div>

      {open && (
        <AddVehicleModal
          onClose={() => setOpen(false)}
          onCreate={(payload) => dispatch(addVehicle(payload))}
        />
      )}
    </div>
  );
}

