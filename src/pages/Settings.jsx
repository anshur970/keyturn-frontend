import React, { useState } from "react";
import PageScaffold from "../ui/PageScaffold";
import { Save } from "lucide-react";

export default function Settings() {
  const [form, setForm] = useState({
    company: "KeyTurn Rentals",
    currency: "USD",
    timezone: "UTC",
    supportEmail: "support@keyturn.dev",
  });

  const set = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  return (
    <div className="space-y-5">
      <PageScaffold
        title="Settings"
        subtitle="Manage organization preferences and defaults."
        action={
          <button className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700">
            <Save size={18} /> Save Changes
          </button>
        }
      />

      <div className="rounded-xl border bg-white p-5 grid gap-4 sm:grid-cols-2">
        <div>
          <div className="text-sm font-medium text-gray-700">Company Name</div>
          <input className="mt-2 w-full rounded-lg border px-3 py-2 text-sm" value={form.company} onChange={(e) => set("company", e.target.value)} />
        </div>
        <div>
          <div className="text-sm font-medium text-gray-700">Support Email</div>
          <input className="mt-2 w-full rounded-lg border px-3 py-2 text-sm" value={form.supportEmail} onChange={(e) => set("supportEmail", e.target.value)} />
        </div>
        <div>
          <div className="text-sm font-medium text-gray-700">Currency</div>
          <select className="mt-2 w-full rounded-lg border px-3 py-2 text-sm bg-white" value={form.currency} onChange={(e) => set("currency", e.target.value)}>
            <option>USD</option>
            <option>KES</option>
            <option>EUR</option>
            <option>GBP</option>
          </select>
        </div>
        <div>
          <div className="text-sm font-medium text-gray-700">Timezone</div>
          <select className="mt-2 w-full rounded-lg border px-3 py-2 text-sm bg-white" value={form.timezone} onChange={(e) => set("timezone", e.target.value)}>
            <option>UTC</option>
            <option>Africa/Nairobi</option>
            <option>America/New_York</option>
            <option>Europe/London</option>
          </select>
        </div>
      </div>

      <div className="rounded-xl border bg-white p-5">
        <div className="font-semibold text-gray-900">Security</div>
        <div className="mt-2 text-sm text-gray-500">Role-based access control hooks can plug in here.</div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <button className="rounded-lg border px-4 py-2 text-sm hover:bg-gray-50">Reset Password Policy</button>
          <button className="rounded-lg border px-4 py-2 text-sm hover:bg-gray-50">Manage Roles</button>
        </div>
      </div>
    </div>
  );
}
