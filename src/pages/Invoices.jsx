import React, { useMemo, useState } from "react";
import PageScaffold from "../ui/PageScaffold";
import SearchBar from "../ui/SearchBar";
import TableShell from "../ui/TableShell";
import Pill from "../ui/Pill";
import { Plus, Trash2, CheckCircle2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addInvoice, markInvoicePaid, removeInvoice, setInvoiceFilter } from "../redux/slices/invoicesSlice";

export default function Invoices() {
  const dispatch = useDispatch();
  const { invoices, filters } = useSelector((s) => s.invoices);
  const customers = useSelector((s) => s.customers.customers);
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = (filters.q || "").toLowerCase();
    return invoices.filter((i) => {
      const okQ = (i.number + i.customer).toLowerCase().includes(q);
      const okS = filters.status === "all" ? true : i.status === filters.status;
      return okQ && okS;
    });
  }, [invoices, filters]);

  return (
    <div className="space-y-5">
      <PageScaffold
        title="Invoices"
        subtitle="Track payments and invoice status."
        action={
          <button
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Plus size={18} /> Create Invoice
          </button>
        }
      />

      <div className="rounded-xl border bg-white p-4">
        <div className="grid gap-3 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SearchBar
              value={filters.q}
              onChange={(v) => dispatch(setInvoiceFilter({ key: "q", value: v }))}
              placeholder="Search by invoice number or customer..."
            />
          </div>

          <div className="lg:col-span-3">
            <select
              value={filters.status}
              onChange={(e) => dispatch(setInvoiceFilter({ key: "status", value: e.target.value }))}
              className="w-full rounded-lg border px-3 py-2.5 text-sm bg-white"
            >
              <option value="all">All Status</option>
              <option value="paid">Paid</option>
              <option value="unpaid">Unpaid</option>
            </select>
          </div>

          <div className="lg:col-span-3 flex items-center justify-end text-sm text-gray-600">
            Showing <span className="mx-1 font-semibold text-gray-900">{filtered.length}</span> invoices
          </div>
        </div>
      </div>

      <TableShell
        isEmpty={!filtered.length}
        empty="No invoices found."
        header={
          <>
            <div className="col-span-3">Invoice</div>
            <div className="col-span-3">Customer</div>
            <div className="col-span-2">Issued</div>
            <div className="col-span-2">Amount</div>
            <div className="col-span-1">Status</div>
            <div className="col-span-1 text-right">Actions</div>
          </>
        }
      >
        {filtered.map((i) => (
          <div key={i.id} className="grid grid-cols-12 px-4 py-3 border-t text-sm items-center">
            <div className="col-span-3 font-medium text-gray-900">{i.number}</div>
            <div className="col-span-3 text-gray-700">{i.customer}</div>
            <div className="col-span-2 text-gray-700">{i.issuedAt}</div>
            <div className="col-span-2 text-gray-700">${i.amount}</div>
            <div className="col-span-1">
              {i.status === "paid" ? <Pill tone="green">Paid</Pill> : <Pill tone="amber">Unpaid</Pill>}
            </div>
            <div className="col-span-1 flex justify-end gap-2">
              <button
                title="Mark Paid"
                onClick={() => dispatch(markInvoicePaid(i.id))}
                disabled={i.status === "paid"}
                className="h-8 w-8 rounded-lg grid place-items-center hover:bg-gray-100 text-gray-600 disabled:opacity-40"
              >
                <CheckCircle2 size={16} />
              </button>
              <button
                title="Delete"
                onClick={() => dispatch(removeInvoice(i.id))}
                className="h-8 w-8 rounded-lg grid place-items-center hover:bg-gray-100 text-gray-600 hover:text-red-600"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </TableShell>

      {open && (
        <InvoiceModal
          customers={customers}
          onClose={() => setOpen(false)}
          onCreate={(payload) => dispatch(addInvoice(payload))}
        />
      )}
    </div>
  );
}

function InvoiceModal({ customers, onClose, onCreate }) {
  const [form, setForm] = useState({
    number: `INV-${Math.floor(1000 + Math.random() * 9000)}`,
    customer: customers?.[0]?.name || "",
    amount: 0,
  });

  const set = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/30 p-4">
      <div className="w-full max-w-2xl rounded-xl border bg-white overflow-hidden">
        <div className="px-5 py-4 border-b flex items-center justify-between">
          <div>
            <div className="font-semibold text-gray-900">Create Invoice</div>
            <div className="text-sm text-gray-500">Creates an invoice in “unpaid” status.</div>
          </div>
          <button onClick={onClose} className="rounded-md px-2 py-1 hover:bg-gray-100">✕</button>
        </div>

        <div className="p-5 grid gap-3 sm:grid-cols-2">
          <input className="rounded-lg border px-3 py-2 text-sm" value={form.number} onChange={(e) => set("number", e.target.value)} />
          <select className="rounded-lg border px-3 py-2 text-sm bg-white" value={form.customer} onChange={(e) => set("customer", e.target.value)}>
            {customers.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
          </select>
          <input className="rounded-lg border px-3 py-2 text-sm sm:col-span-2" type="number" placeholder="Amount ($)" value={form.amount} onChange={(e) => set("amount", Number(e.target.value))} />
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
