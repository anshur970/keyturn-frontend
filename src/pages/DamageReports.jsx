import React, { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import PageScaffold from "../ui/PageScaffold";
import { addDamageReport, removeDamageReport, setDamageFilter, updateDamageReport } from "../redux/slices/damageReportsSlice";
import { Plus, Search, Trash2, CheckCircle2, CircleDot } from "lucide-react";

function Pill({ tone = "gray", children }) {
  const map = {
    gray: "bg-gray-100 text-gray-700",
    red: "bg-red-100 text-red-700",
    amber: "bg-amber-100 text-amber-800",
    blue: "bg-blue-100 text-blue-700",
    green: "bg-emerald-100 text-emerald-700",
  };
  return <span className={`rounded-full px-3 py-1 text-xs font-medium ${map[tone]}`}>{children}</span>;
}

export default function DamageReports() {
  const dispatch = useDispatch();
  const { reports, filters } = useSelector((s) => s.damageReports);
  const vehicles = useSelector((s) => s.fleet.vehicles);
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = (filters.q || "").toLowerCase();
    return reports.filter((r) => {
      const okQ = (r.vehicleName + r.summary).toLowerCase().includes(q);
      const okS = filters.status === "all" ? true : r.status === filters.status;
      const okV = filters.severity === "all" ? true : r.severity === filters.severity;
      return okQ && okS && okV;
    });
  }, [reports, filters]);

  const severityTone = (s) => (s === "severe" ? "red" : s === "moderate" ? "amber" : "blue");
  const statusTone = (s) => (s === "open" ? "amber" : "green");

  return (
    <div className="space-y-5">
      <PageScaffold
        title="Damage Reports"
        subtitle="Log incidents, track severity, and close reports after resolution."
        action={
          <button
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Plus size={18} /> New Report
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
                onChange={(e) => dispatch(setDamageFilter({ key: "q", value: e.target.value }))}
                placeholder="Search vehicle or summary..."
                className="w-full rounded-lg border px-10 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <select
              value={filters.status}
              onChange={(e) => dispatch(setDamageFilter({ key: "status", value: e.target.value }))}
              className="w-full rounded-lg border px-3 py-2.5 text-sm bg-white"
            >
              <option value="all">All Status</option>
              <option value="open">Open</option>
              <option value="closed">Closed</option>
            </select>
          </div>

          <div className="lg:col-span-3">
            <select
              value={filters.severity}
              onChange={(e) => dispatch(setDamageFilter({ key: "severity", value: e.target.value }))}
              className="w-full rounded-lg border px-3 py-2.5 text-sm bg-white"
            >
              <option value="all">All Severity</option>
              <option value="minor">Minor</option>
              <option value="moderate">Moderate</option>
              <option value="severe">Severe</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border bg-white overflow-hidden">
        <div className="grid grid-cols-12 bg-gray-50 px-4 py-3 text-xs font-semibold text-gray-600">
          <div className="col-span-3">Vehicle</div>
          <div className="col-span-4">Summary</div>
          <div className="col-span-2">Severity</div>
          <div className="col-span-2">Estimate</div>
          <div className="col-span-1 text-right">Actions</div>
        </div>

        {filtered.map((r) => (
          <div key={r.id} className="grid grid-cols-12 px-4 py-3 border-t text-sm items-center">
            <div className="col-span-3 font-medium text-gray-900">{r.vehicleName}</div>
            <div className="col-span-4 text-gray-700">{r.summary}</div>
            <div className="col-span-2">
              <Pill tone={severityTone(r.severity)}>{r.severity}</Pill>
              <span className="ml-2">
                <Pill tone={statusTone(r.status)}>{r.status}</Pill>
              </span>
            </div>
            <div className="col-span-2 text-gray-700">${r.estimate}</div>

            <div className="col-span-1 flex justify-end gap-2">
              {r.status === "open" ? (
                <button
                  title="Close report"
                  onClick={() => dispatch(updateDamageReport({ id: r.id, patch: { status: "closed" } }))}
                  className="h-8 w-8 rounded-lg grid place-items-center hover:bg-gray-100 text-gray-600"
                >
                  <CheckCircle2 size={16} />
                </button>
              ) : (
                <button
                  title="Re-open report"
                  onClick={() => dispatch(updateDamageReport({ id: r.id, patch: { status: "open" } }))}
                  className="h-8 w-8 rounded-lg grid place-items-center hover:bg-gray-100 text-gray-600"
                >
                  <CircleDot size={16} />
                </button>
              )}

              <button
                title="Delete"
                onClick={() => dispatch(removeDamageReport(r.id))}
                className="h-8 w-8 rounded-lg grid place-items-center hover:bg-gray-100 text-gray-600 hover:text-red-600"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}

        {!filtered.length && (
          <div className="px-4 py-10 text-center text-sm text-gray-500">No damage reports found.</div>
        )}
      </div>

      {open && (
        <DamageModal
          vehicles={vehicles}
          onClose={() => setOpen(false)}
          onCreate={(payload) => dispatch(addDamageReport(payload))}
        />
      )}
    </div>
  );
}

function DamageModal({ vehicles, onClose, onCreate }) {
  const [form, setForm] = useState({
    vehicleName: vehicles?.[0]?.name || "",
    summary: "",
    severity: "minor",
    estimate: 0,
  });

  const set = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/30 p-4">
      <div className="w-full max-w-2xl rounded-xl border bg-white overflow-hidden">
        <div className="px-5 py-4 border-b flex items-center justify-between">
          <div>
            <div className="font-semibold text-gray-900">New Damage Report</div>
            <div className="text-sm text-gray-500">Creates a report in “open” status.</div>
          </div>
          <button onClick={onClose} className="rounded-md px-2 py-1 hover:bg-gray-100">✕</button>
        </div>

        <div className="p-5 grid gap-3 sm:grid-cols-2">
          <select className="rounded-lg border px-3 py-2 text-sm bg-white"
            value={form.vehicleName} onChange={(e) => set("vehicleName", e.target.value)}>
            {vehicles.map((v) => <option key={v.id} value={v.name}>{v.name}</option>)}
          </select>

          <select className="rounded-lg border px-3 py-2 text-sm bg-white"
            value={form.severity} onChange={(e) => set("severity", e.target.value)}>
            <option value="minor">minor</option>
            <option value="moderate">moderate</option>
            <option value="severe">severe</option>
          </select>

          <input className="rounded-lg border px-3 py-2 text-sm sm:col-span-2"
            placeholder="Summary (e.g., scratch on rear bumper)"
            value={form.summary} onChange={(e) => set("summary", e.target.value)} />

          <input className="rounded-lg border px-3 py-2 text-sm"
            type="number" placeholder="Estimate ($)"
            value={form.estimate} onChange={(e) => set("estimate", Number(e.target.value))} />
        </div>

        <div className="px-5 py-4 border-t flex justify-end gap-2">
          <button onClick={onClose} className="rounded-lg border bg-white px-4 py-2 text-sm hover:bg-gray-50">Cancel</button>
          <button
            onClick={() => { onCreate(form); onClose(); }}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Create Report
          </button>
        </div>
      </div>
    </div>
  );
}
