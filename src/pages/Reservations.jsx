import React, { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import PageScaffold from "../ui/PageScaffold";
import { addReservation, setReservationFilter, updateReservation, removeReservation } from "../redux/slices/reservationsSlice";
import { Plus, Search, Trash2, Calendar, CheckCircle2, Clock3, Undo2 } from "lucide-react";

function StatusPill({ status }) {
  const map = {
    hold: "bg-amber-100 text-amber-800",
    active: "bg-blue-100 text-blue-700",
    extended: "bg-emerald-100 text-emerald-700",
    cancelled: "bg-red-100 text-red-700",
  };
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-medium ${map[status] || "bg-gray-100 text-gray-700"}`}>
      {status}
    </span>
  );
}

export default function Reservations() {
  const dispatch = useDispatch();
  const { reservations, filters } = useSelector((s) => s.reservations);
  const vehicles = useSelector((s) => s.fleet.vehicles);
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = (filters.q || "").toLowerCase();
    return reservations.filter((r) => {
      const okQ = (r.customerName + r.vehicleName).toLowerCase().includes(q);
      const okS = filters.status === "all" ? true : r.status === filters.status;
      return okQ && okS;
    });
  }, [reservations, filters]);

  return (
    <div className="space-y-5">
      <PageScaffold
        title="Reservations"
        subtitle="Manage holds, extensions, and cancellations."
        action={
          <button
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Plus size={18} /> New Reservation
          </button>
        }
      />

      {/* Filters */}
      <div className="rounded-xl border bg-white p-4">
        <div className="grid gap-3 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                value={filters.q}
                onChange={(e) => dispatch(setReservationFilter({ key: "q", value: e.target.value }))}
                placeholder="Search by customer or vehicle..."
                className="w-full rounded-lg border px-10 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <select
              value={filters.status}
              onChange={(e) => dispatch(setReservationFilter({ key: "status", value: e.target.value }))}
              className="w-full rounded-lg border px-3 py-2.5 text-sm bg-white"
            >
              <option value="all">All Status</option>
              <option value="hold">Hold</option>
              <option value="active">Active</option>
              <option value="extended">Extended</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <div className="lg:col-span-3 flex items-center justify-end text-sm text-gray-600">
            Showing <span className="mx-1 font-semibold text-gray-900">{filtered.length}</span> reservations
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border bg-white overflow-hidden">
        <div className="grid grid-cols-12 gap-0 bg-gray-50 px-4 py-3 text-xs font-semibold text-gray-600">
          <div className="col-span-3">Customer</div>
          <div className="col-span-3">Vehicle</div>
          <div className="col-span-2">Start</div>
          <div className="col-span-2">End</div>
          <div className="col-span-1">Status</div>
          <div className="col-span-1 text-right">Actions</div>
        </div>

        {filtered.map((r) => (
          <div key={r.id} className="grid grid-cols-12 px-4 py-3 border-t text-sm items-center">
            <div className="col-span-3 text-gray-900 font-medium">{r.customerName}</div>
            <div className="col-span-3 text-gray-700">{r.vehicleName}</div>
            <div className="col-span-2 text-gray-700 inline-flex items-center gap-2">
              <Calendar size={16} className="text-gray-400" /> {r.startDate}
            </div>
            <div className="col-span-2 text-gray-700">{r.endDate}</div>
            <div className="col-span-1"><StatusPill status={r.status} /></div>

            <div className="col-span-1 flex items-center justify-end gap-2">
              <button
                title="Confirm (Hold → Active)"
                onClick={() => r.status === "hold" && dispatch(updateReservation({ id: r.id, patch: { status: "active" } }))}
                className="h-8 w-8 rounded-lg grid place-items-center hover:bg-gray-100 text-gray-600 disabled:opacity-40"
                disabled={r.status !== "hold"}
              >
                <CheckCircle2 size={16} />
              </button>

              <button
                title="Extend (+1 day)"
                onClick={() => {
                  const d = new Date(r.endDate);
                  d.setDate(d.getDate() + 1);
                  dispatch(updateReservation({
                    id: r.id,
                    patch: { endDate: d.toISOString().slice(0, 10), status: "extended" },
                  }));
                }}
                className="h-8 w-8 rounded-lg grid place-items-center hover:bg-gray-100 text-gray-600"
              >
                <Clock3 size={16} />
              </button>

              <button
                title="Cancel"
                onClick={() => dispatch(updateReservation({ id: r.id, patch: { status: "cancelled" } }))}
                className="h-8 w-8 rounded-lg grid place-items-center hover:bg-gray-100 text-gray-600"
              >
                <Undo2 size={16} />
              </button>

              <button
                title="Delete"
                onClick={() => dispatch(removeReservation(r.id))}
                className="h-8 w-8 rounded-lg grid place-items-center hover:bg-gray-100 text-gray-600 hover:text-red-600"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}

        {!filtered.length && (
          <div className="px-4 py-10 text-center text-sm text-gray-500">No reservations found.</div>
        )}
      </div>

      {open && (
        <ReservationModal
          vehicles={vehicles}
          onClose={() => setOpen(false)}
          onCreate={(payload) => dispatch(addReservation(payload))}
        />
      )}
    </div>
  );
}

function ReservationModal({ vehicles, onClose, onCreate }) {
  const [form, setForm] = useState({
    customerName: "",
    vehicleName: vehicles?.[0]?.name || "",
    startDate: "",
    endDate: "",
  });

  const set = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/30 p-4">
      <div className="w-full max-w-2xl rounded-xl border bg-white overflow-hidden">
        <div className="px-5 py-4 border-b flex items-center justify-between">
          <div>
            <div className="font-semibold text-gray-900">New Reservation</div>
            <div className="text-sm text-gray-500">Creates a reservation in “hold” status.</div>
          </div>
          <button onClick={onClose} className="rounded-md px-2 py-1 hover:bg-gray-100">✕</button>
        </div>

        <div className="p-5 grid gap-3 sm:grid-cols-2">
          <input className="rounded-lg border px-3 py-2 text-sm" placeholder="Customer name"
            value={form.customerName} onChange={(e) => set("customerName", e.target.value)} />
          <select className="rounded-lg border px-3 py-2 text-sm bg-white"
            value={form.vehicleName} onChange={(e) => set("vehicleName", e.target.value)}>
            {vehicles.map((v) => <option key={v.id} value={v.name}>{v.name}</option>)}
          </select>

          <input className="rounded-lg border px-3 py-2 text-sm" placeholder="Start date (YYYY-MM-DD)"
            value={form.startDate} onChange={(e) => set("startDate", e.target.value)} />
          <input className="rounded-lg border px-3 py-2 text-sm" placeholder="End date (YYYY-MM-DD)"
            value={form.endDate} onChange={(e) => set("endDate", e.target.value)} />
        </div>

        <div className="px-5 py-4 border-t flex justify-end gap-2">
          <button onClick={onClose} className="rounded-lg border bg-white px-4 py-2 text-sm hover:bg-gray-50">Cancel</button>
          <button
            onClick={() => { onCreate(form); onClose(); }}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Create Hold
          </button>
        </div>
      </div>
    </div>
  );
}
