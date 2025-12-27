import React, { useState } from "react";

export default function AddVehicleModal({ onClose, onCreate }) {
  const [form, setForm] = useState({
    name: "",
    year: 2024,
    color: "",
    license: "",
    mileage: 0,
    category: "Midsize",
    pricePerDay: 99,
    status: "available",
    nextService: "",
    features: "Automatic, AC, Bluetooth",
    imageUrl: "",
  });

  const set = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/30 p-4">
      <div className="w-full max-w-2xl rounded-xl border bg-white overflow-hidden">
        <div className="px-5 py-4 border-b flex items-center justify-between">
          <div className="font-semibold text-gray-900">Add Vehicle</div>
          <button onClick={onClose} className="rounded-md px-2 py-1 hover:bg-gray-100">✕</button>
        </div>

        <div className="p-5 grid gap-3 sm:grid-cols-2">
          <input className="rounded-lg border px-3 py-2 text-sm" placeholder="Vehicle name" value={form.name} onChange={(e) => set("name", e.target.value)} />
          <input className="rounded-lg border px-3 py-2 text-sm" type="number" placeholder="Year" value={form.year} onChange={(e) => set("year", e.target.value)} />
          <input className="rounded-lg border px-3 py-2 text-sm" placeholder="Color" value={form.color} onChange={(e) => set("color", e.target.value)} />
          <input className="rounded-lg border px-3 py-2 text-sm" placeholder="License" value={form.license} onChange={(e) => set("license", e.target.value)} />
          <input className="rounded-lg border px-3 py-2 text-sm" type="number" placeholder="Mileage" value={form.mileage} onChange={(e) => set("mileage", e.target.value)} />
          <input className="rounded-lg border px-3 py-2 text-sm" placeholder="Category" value={form.category} onChange={(e) => set("category", e.target.value)} />
          <input className="rounded-lg border px-3 py-2 text-sm" type="number" placeholder="Price per day" value={form.pricePerDay} onChange={(e) => set("pricePerDay", e.target.value)} />

          <select className="rounded-lg border px-3 py-2 text-sm" value={form.status} onChange={(e) => set("status", e.target.value)}>
            <option value="available">available</option>
            <option value="rented">rented</option>
            <option value="maintenance">maintenance</option>
          </select>

          <input className="rounded-lg border px-3 py-2 text-sm sm:col-span-2" placeholder="Image URL (optional)" value={form.imageUrl} onChange={(e) => set("imageUrl", e.target.value)} />
          <input className="rounded-lg border px-3 py-2 text-sm sm:col-span-2" placeholder="Next service (YYYY-MM-DD)" value={form.nextService} onChange={(e) => set("nextService", e.target.value)} />
          <input className="rounded-lg border px-3 py-2 text-sm sm:col-span-2" placeholder="Features (comma separated)" value={form.features} onChange={(e) => set("features", e.target.value)} />
        </div>

        <div className="px-5 py-4 border-t flex justify-end gap-2">
          <button onClick={onClose} className="rounded-lg border bg-white px-4 py-2 text-sm hover:bg-gray-50">
            Cancel
          </button>
          <button
            onClick={() => {
              onCreate({
                ...form,
                year: Number(form.year),
                mileage: Number(form.mileage),
                pricePerDay: Number(form.pricePerDay),
                features: form.features.split(",").map((x) => x.trim()).filter(Boolean),
              });
              onClose();
            }}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
}
