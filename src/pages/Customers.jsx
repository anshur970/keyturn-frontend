import React, { useMemo, useState } from "react";
import PageScaffold from "../ui/PageScaffold";
import SearchBar from "../ui/SearchBar";
import TableShell from "../ui/TableShell";
import Pill from "../ui/Pill";
import { Plus, Trash2, BadgeCheck } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addCustomer, removeCustomer, setCustomerFilter, toggleCustomerVerified } from "../redux/slices/customersSlice";

export default function Customers() {
  const dispatch = useDispatch();
  const { customers, filters } = useSelector((s) => s.customers);
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = (filters.q || "").toLowerCase();
    return customers.filter((c) => (c.name + c.email + c.phone).toLowerCase().includes(q));
  }, [customers, filters]);

  return (
    <div className="space-y-5">
      <PageScaffold
        title="Customers"
        subtitle="Manage customer profiles and verification."
        action={
          <button
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Plus size={18} /> Add Customer
          </button>
        }
      />

      <div className="rounded-xl border bg-white p-4">
        <div className="grid gap-3 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SearchBar
              value={filters.q}
              onChange={(v) => dispatch(setCustomerFilter({ key: "q", value: v }))}
              placeholder="Search customers..."
            />
          </div>
          <div className="lg:col-span-6 flex items-center justify-end text-sm text-gray-600">
            Showing <span className="mx-1 font-semibold text-gray-900">{filtered.length}</span> customers
          </div>
        </div>
      </div>

      <TableShell
        isEmpty={!filtered.length}
        empty="No customers found."
        header={
          <>
            <div className="col-span-3">Name</div>
            <div className="col-span-3">Email</div>
            <div className="col-span-3">Phone</div>
            <div className="col-span-2">Verified</div>
            <div className="col-span-1 text-right">Actions</div>
          </>
        }
      >
        {filtered.map((c) => (
          <div key={c.id} className="grid grid-cols-12 px-4 py-3 border-t text-sm items-center">
            <div className="col-span-3 font-medium text-gray-900">{c.name}</div>
            <div className="col-span-3 text-gray-700">{c.email}</div>
            <div className="col-span-3 text-gray-700">{c.phone}</div>
            <div className="col-span-2">
              {c.verified ? <Pill tone="green">Verified</Pill> : <Pill tone="amber">Pending</Pill>}
            </div>
            <div className="col-span-1 flex justify-end gap-2">
              <button
                title="Toggle Verified"
                onClick={() => dispatch(toggleCustomerVerified(c.id))}
                className="h-8 w-8 rounded-lg grid place-items-center hover:bg-gray-100 text-gray-600"
              >
                <BadgeCheck size={16} />
              </button>
              <button
                title="Delete"
                onClick={() => dispatch(removeCustomer(c.id))}
                className="h-8 w-8 rounded-lg grid place-items-center hover:bg-gray-100 text-gray-600 hover:text-red-600"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </TableShell>

      {open && (
        <CustomerModal
          onClose={() => setOpen(false)}
          onCreate={(payload) => dispatch(addCustomer(payload))}
        />
      )}
    </div>
  );
}

function CustomerModal({ onClose, onCreate }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const set = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/30 p-4">
      <div className="w-full max-w-2xl rounded-xl border bg-white overflow-hidden">
        <div className="px-5 py-4 border-b flex items-center justify-between">
          <div>
            <div className="font-semibold text-gray-900">Add Customer</div>
            <div className="text-sm text-gray-500">Creates a customer profile (not verified by default).</div>
          </div>
          <button onClick={onClose} className="rounded-md px-2 py-1 hover:bg-gray-100">✕</button>
        </div>

        <div className="p-5 grid gap-3 sm:grid-cols-2">
          <input className="rounded-lg border px-3 py-2 text-sm" placeholder="Name" value={form.name} onChange={(e) => set("name", e.target.value)} />
          <input className="rounded-lg border px-3 py-2 text-sm" placeholder="Email" value={form.email} onChange={(e) => set("email", e.target.value)} />
          <input className="rounded-lg border px-3 py-2 text-sm sm:col-span-2" placeholder="Phone" value={form.phone} onChange={(e) => set("phone", e.target.value)} />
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
