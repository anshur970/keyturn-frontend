import React, { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import PageScaffold from "../ui/PageScaffold";
import { addRatePlan, removeRatePlan, setRatePlanFilter, updateRatePlan } from "../redux/slices/ratePlansSlice";
import { Plus, Search, Pencil, Trash2, ToggleLeft, ToggleRight } from "lucide-react";

export default function RatePlans() {
  const dispatch = useDispatch();
  const { ratePlans, filters } = useSelector((s) => s.ratePlans);
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = (filters.q || "").toLowerCase();
    return ratePlans.filter((p) => (p.name + p.insurance).toLowerCase().includes(q));
  }, [ratePlans, filters]);

  return (
    <div className="space-y-5">
      <PageScaffold
        title="Rate Plans"
        subtitle="Manage pricing, deposits, and insurance options."
        action={
          <button
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Plus size={18} /> Add Plan
          </button>
        }
      />

      {/* Search */}
      <div className="rounded-xl border bg-white p-4">
        <div className="grid gap-3 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                value={filters.q}
                onChange={(e) => dispatch(setRatePlanFilter({ key: "q", value: e.target.value }))}
                placeholder="Search rate plans..."
                className="w-full rounded-lg border px-10 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>
          <div className="lg:col-span-6 flex items-center justify-end text-sm text-gray-600">
            Showing <span className="mx-1 font-semibold text-gray-900">{filtered.length}</span> plans
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border bg-white overflow-hidden">
        <div className="grid grid-cols-12 bg-gray-50 px-4 py-3 text-xs font-semibold text-gray-600">
          <div className="col-span-4">Plan</div>
          <div className="col-span-2">Daily Rate</div>
          <div className="col-span-2">Deposit</div>
          <div className="col-span-2">Insurance</div>
          <div className="col-span-1">Active</div>
          <div className="col-span-1 text-right">Actions</div>
        </div>

        {filtered.map((p) => (
          <div key={p.id} className="grid grid-cols-12 px-4 py-3 border-t text-sm items-center">
            <div className="col-span-4 font-medium text-gray-900">{p.name}</div>
            <div className="col-span-2 text-gray-700">${p.dailyRate}/day</div>
            <div className="col-span-2 text-gray-700">${p.deposit}</div>
            <div className="col-span-2 text-gray-700">{p.insurance}</div>

            <div className="col-span-1">
              <button
                onClick={() => dispatch(updateRatePlan({ id: p.id, patch: { active: !p.active } }))}
                className="h-8 w-8 rounded-lg grid place-items-center hover:bg-gray-100 text-gray-600"
                title="Toggle active"
              >
                {p.active ? <ToggleRight size={18} /> : <ToggleLeft size={18} />}
              </button>
            </div>

            <div className="col-span-1 flex justify-end gap-2">
              <button
                title="Quick edit (+$5/day)"
                onClick={() => dispatch(updateRatePlan({ id: p.id, patch: { dailyRate: p.dailyRate + 5 } }))}
                className="h-8 w-8 rounded-lg grid place-items-center hover:bg-gray-100 text-gray-600"
              >
                <Pencil size={16} />
              </button>
              <button
                title="Delete"
                onClick={() => dispatch(removeRatePlan(p.id))}
                className="h-8 w-8 rounded-lg grid place-items-center hover:bg-gray-100 text-gray-600 hover:text-red-600"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}

        {!filtered.length && (
          <div className="px-4 py-10 text-center text-sm text-gray-500">No rate plans found.</div>
        )}
      </div>

      {open && (
        <RatePlanModal
          onClose={() => setOpen(false)}
          onCreate={(payload) => dispatch(addRatePlan(payload))}
        />
      )}
    </div>
  );
}

function RatePlanModal({ onClose, onCreate }) {
  const [form, setForm] = useState({
    name: "",
    dailyRate: 99,
    deposit: 200,
    insurance: "Basic",
  });

  const set = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/30 p-4">
      <div className="w-full max-w-2xl rounded-xl border bg-white overflow-hidden">
        <div className="px-5 py-4 border-b flex items-center justify-between">
          <div>
            <div className="font-semibold text-gray-900">Add Rate Plan</div>
            <div className="text-sm text-gray-500">Create pricing + deposit + insurance settings.</div>
          </div>
          <button onClick={onClose} className="rounded-md px-2 py-1 hover:bg-gray-100">✕</button>
        </div>

        <div className="p-5 grid gap-3 sm:grid-cols-2">
          <input className="rounded-lg border px-3 py-2 text-sm" placeholder="Plan name"
            value={form.name} onChange={(e) => set("name", e.target.value)} />
          <select className="rounded-lg border px-3 py-2 text-sm bg-white"
            value={form.insurance} onChange={(e) => set("insurance", e.target.value)}>
            <option>Basic</option>
            <option>Standard</option>
            <option>Premium</option>
          </select>

          <input className="rounded-lg border px-3 py-2 text-sm" type="number" placeholder="Daily rate"
            value={form.dailyRate} onChange={(e) => set("dailyRate", Number(e.target.value))} />
          <input className="rounded-lg border px-3 py-2 text-sm" type="number" placeholder="Deposit"
            value={form.deposit} onChange={(e) => set("deposit", Number(e.target.value))} />
        </div>

        <div className="px-5 py-4 border-t flex justify-end gap-2">
          <button onClick={onClose} className="rounded-lg border bg-white px-4 py-2 text-sm hover:bg-gray-50">Cancel</button>
          <button
            onClick={() => { onCreate(form); onClose(); }}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Create Plan
          </button>
        </div>
      </div>
    </div>
  );
}
