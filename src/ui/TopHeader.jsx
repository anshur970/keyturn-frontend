import React from "react";
import { Bell, LogOut, UserCircle2 } from "lucide-react";

export default function TopHeader() {
  return (
    <header className="h-16 border-b bg-white flex items-center justify-between px-6">
      {/* Brand */}
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-lg bg-blue-600 grid place-items-center text-white font-bold">
          ◈
        </div>
        <div className="leading-tight">
          <div className="font-semibold text-gray-900">KeyTurn</div>
          <div className="text-xs text-gray-500">Car Rental Management</div>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        <button className="relative h-9 w-9 rounded-full hover:bg-gray-100 grid place-items-center text-gray-600">
          <Bell size={18} />
          <span className="absolute -top-1 -right-1 h-4 min-w-4 px-1 rounded-full bg-red-500 text-[10px] text-white grid place-items-center">
            3
          </span>
        </button>

        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-gray-100 grid place-items-center text-gray-600">
            <UserCircle2 size={20} />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-medium text-gray-900">John Admin</div>
            <div className="text-xs text-gray-500">Admin</div>
          </div>
          <button className="h-9 w-9 rounded-full hover:bg-gray-100 grid place-items-center text-gray-600">
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
