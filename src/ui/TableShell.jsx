import React from "react";

export default function TableShell({ header, children, empty, isEmpty }) {
  return (
    <div className="rounded-xl border bg-white overflow-hidden">
      <div className="grid grid-cols-12 bg-gray-50 px-4 py-3 text-xs font-semibold text-gray-600">
        {header}
      </div>
      {isEmpty ? (
        <div className="px-4 py-10 text-center text-sm text-gray-500">{empty || "No records found."}</div>
      ) : (
        children
      )}
    </div>
  );
}
