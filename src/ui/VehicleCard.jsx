import React from "react";
import StatusBadge from "./StatusBadge";
import { Eye, Pencil, Wrench, Trash2 } from "lucide-react";

const Chip = ({ children }) => (
  <span className="rounded-md bg-gray-100 px-2 py-1 text-xs text-gray-700">
    {children}
  </span>
);

const IconBtn = ({ title, onClick, danger, children }) => (
  <button
    title={title}
    onClick={onClick}
    className={`h-8 w-8 rounded-lg grid place-items-center hover:bg-gray-100 ${
      danger ? "text-gray-500 hover:text-red-600" : "text-gray-500 hover:text-gray-800"
    }`}
  >
    {children}
  </button>
);

export default function VehicleCard({ v, onDelete }) {
  return (
    <div className="rounded-xl border bg-white overflow-hidden">
      {/* Image header */}
      <div className="relative h-44 bg-gray-100">
        {v.imageUrl ? (
          <img src={v.imageUrl} alt={v.name} className="h-full w-full object-cover" />
        ) : null}

        <div className="absolute right-3 top-3">
          <StatusBadge status={v.status} />
        </div>
      </div>

      {/* Body */}
      <div className="p-4">
        <div className="flex items-baseline justify-between gap-3">
          <div className="font-semibold text-gray-900">{v.name}</div>
          <div className="font-semibold text-blue-600">
            ${v.pricePerDay}/day
          </div>
        </div>

        <div className="mt-3 text-sm text-gray-600 space-y-1">
          <div><span className="text-gray-500">Year:</span> {v.year}</div>
          <div><span className="text-gray-500">Color:</span> {v.color}</div>
          <div><span className="text-gray-500">License:</span> {v.license}</div>
          <div><span className="text-gray-500">Mileage:</span> {v.mileage.toLocaleString()} mi</div>
          <div><span className="text-gray-500">Category:</span> {v.category}</div>
        </div>

        <div className="mt-4">
          <div className="text-xs font-medium text-gray-500">Features:</div>
          <div className="mt-2 flex flex-wrap gap-2">
            {(v.features || []).map((f, idx) => (
              <Chip key={`${f}-${idx}`}>{f}</Chip>
            ))}
          </div>
        </div>

        <div className="mt-4 border-t pt-3 flex items-center justify-between">
          {/* action icons */}
          <div className="flex items-center gap-1">
            <IconBtn title="View"><Eye size={16} /></IconBtn>
            <IconBtn title="Edit"><Pencil size={16} /></IconBtn>
            <IconBtn title="Maintenance"><Wrench size={16} /></IconBtn>
            <IconBtn title="Delete" danger onClick={onDelete}><Trash2 size={16} /></IconBtn>
          </div>

          <div className="text-xs text-gray-500">
            Next Service: <span className="text-gray-700">{v.nextService || "—"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
