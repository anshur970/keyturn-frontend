import React, { useMemo, useState } from "react";
import PageScaffold from "../ui/PageScaffold";
import SearchBar from "../ui/SearchBar";
import TableShell from "../ui/TableShell";
import Pill from "../ui/Pill";
import { Plus, Trash2, Power } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addAgent, removeAgent, setAgentFilter, toggleAgentActive } from "../redux/slices/agentsSlice";

export default function Agents() {
  const dispatch = useDispatch();
  const { agents, filters } = useSelector((s) => s.agents);
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = (filters.q || "").toLowerCase();
    return agents.filter((a) => (a.name + a.email + a.role).toLowerCase().includes(q));
  }, [agents, filters]);

  return (
    <div className="space-y-5">
      <PageScaffold
        title="Agents"
        subtitle="Manage agent accounts and access status."
        action={
          <button
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Plus size={18} /> Add Agent
          </button>
        }
      />

      <div className="rounded-xl border bg-white p-4">
        <div className="grid gap-3 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SearchBar
              value={filters.q}
              onChange={(v) => dispatch(setAgentFilter({ key: "q", value: v }))}
              placeholder="Search agents..."
            />
          </div>
          <div className="lg:col-span-6 flex items-center justify-end text-sm text-gray-600">
            Showing <span className="mx-1 font-semibold text-gray-900">{filtered.length}</span> agents
          </div>
        </div>
      </div>

      <TableShell
        isEmpty={!filtered.length}
        empty="No agents found."
        header={
          <>
            <div className="col-span-4">Name</div>
            <div className="col-span-4">Email</div>
            <div className="col-span-2">Role</div>
            <div className="col-span-1">Status</div>
            <div className="col-span-1 text-right">Actions</div>
          </>
        }
      >
        {filtered.map((a) => (
          <div key={a.id} className="grid grid-cols-12 px-4 py-3 border-t text-sm items-center">
            <div className="col-span-4 font-medium text-gray-900">{a.name}</div>
            <div className="col-span-4 text-gray-700">{a.email}</div>
            <div className="col-span-2 text-gray-700">{a.role}</div>
            <div className="col-span-1">
              {a.active ? <Pill tone="green">Active</Pill> : <Pill tone="gray">Disabled</Pill>}
            </div>
            <div className="col-span-1 flex justify-end gap-2">
              <button
                title="Toggle Active"
                onClick={() => dispatch(toggleAgentActive(a.id))}
                className="h-8 w-8 rounded-lg grid place-items-center hover:bg-gray-100 text-gray-600"
              >
                <Power size={16} />
              </button>
              <button
                title="Delete"
                onClick={() => dispatch(removeAgent(a.id))}
                className="h-8 w-8 rounded-lg grid place-items-center hover:bg-gray-100 text-gray-600 hover:text-red-600"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </TableShell>

      {open && (
        <AgentModal
          onClose={() => setOpen(false)}
          onCreate={(payload) => dispatch(addAgent(payload))}
        />
      )}
    </div>
  );
}

function AgentModal({ onClose, onCreate }) {
  const [form, setForm] = useState({ name: "", email: "" });
  const set = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/30 p-4">
      <div className="w-full max-w-2xl rounded-xl border bg-white overflow-hidden">
        <div className="px-5 py-4 border-b flex items-center justify-between">
          <div>
            <div className="font-semibold text-gray-900">Add Agent</div>
            <div className="text-sm text-gray-500">Creates an agent account (active by default).</div>
          </div>
          <button onClick={onClose} className="rounded-md px-2 py-1 hover:bg-gray-100">✕</button>
        </div>

        <div className="p-5 grid gap-3 sm:grid-cols-2">
          <input className="rounded-lg border px-3 py-2 text-sm" placeholder="Name" value={form.name} onChange={(e) => set("name", e.target.value)} />
          <input className="rounded-lg border px-3 py-2 text-sm" placeholder="Email" value={form.email} onChange={(e) => set("email", e.target.value)} />
        </div>

        <div className="px-5 py-4 border-t flex justify-end gap-2">
          <button onClick={onClose} className="rounded-lg border bg-white px-4 py-2 text-sm hover:bg-gray-50">Cancel</button>
          <button onClick={() => { onCreate(form); onClose(); }} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
            Create
          </button>
        </div>
      </div>
    </div>
  );
}
