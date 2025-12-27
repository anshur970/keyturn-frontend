import React from "react";
import { Search, SlidersHorizontal } from "lucide-react";

export default function FleetFilters({ filters, categories, onChange }) {
  return (
    <div className="rounded-xl border bg-white p-4">
      <div className="grid gap-3 lg:grid-cols-12">
        {/* Search */}
        <div className="lg:col-span-4">
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={filters.q}
              onChange={(e) => onChange("q", e.target.value)}
              placeholder="Search vehicles..."
              className="w-full rounded-lg border px-10 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        {/* Status */}
        <div className="lg:col-span-3">
          <select
            value={filters.status}
            onChange={(e) => onChange("status", e.target.value)}
            className="w-full rounded-lg border px-3 py-2.5 text-sm bg-white"
          >
            <option value="all">All Status</option>
            <option value="available">Available</option>
            <option value="rented">Rented</option>
            <option value="maintenance">Maintenance</option>
          </select>
        </div>

        {/* Categories */}
        <div className="lg:col-span-3">
          <select
            value={filters.category}
            onChange={(e) => onChange("category", e.target.value)}
            className="w-full rounded-lg border px-3 py-2.5 text-sm bg-white"
          >
            <option value="all">All Categories</option>
            {categories
              .filter((c) => c !== "all")
              .map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
          </select>
        </div>

        {/* More Filters */}
        <div className="lg:col-span-2">
          <button className="w-full inline-flex items-center justify-center gap-2 rounded-lg border bg-gray-50 px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-100">
            <SlidersHorizontal size={16} className="text-gray-600" />
            More Filters
          </button>
        </div>
      </div>
    </div>
  );
}
