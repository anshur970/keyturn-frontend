import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Car,
  CalendarClock,
  Users,
  UserCog,
  AlertTriangle,
  Receipt,
  Tag,
  LineChart,
  Settings,
} from "lucide-react";

const items = [
  { to: "/dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { to: "/fleet", label: "Fleet Management", Icon: Car },
  { to: "/reservations", label: "Reservations", Icon: CalendarClock },
  { to: "/customers", label: "Customers", Icon: Users },
  { to: "/agents", label: "Agents", Icon: UserCog },
  { to: "/damage-reports", label: "Damage Reports", Icon: AlertTriangle },
  { to: "/invoices", label: "Invoices", Icon: Receipt },
  { to: "/rate-plans", label: "Rate Plans", Icon: Tag },
  { to: "/analytics", label: "Analytics", Icon: LineChart },
  { to: "/settings", label: "Settings", Icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="w-72 border-r bg-white px-3 py-4">
      <div className="space-y-1">
        {items.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                isActive
                  ? "bg-blue-50 text-blue-700 font-medium ring-1 ring-blue-100"
                  : "text-gray-600 hover:bg-gray-50"
              }`
            }
          >
            <Icon size={18} className="shrink-0" />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </aside>
  );
}
