import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AppShell from "./layouts/AppShell";

import Dashboard from "./pages/Dashboard";
import Fleet from "./pages/Fleet";
import Reservations from "./pages/Reservations";
import Customers from "./pages/Customers";
import Agents from "./pages/Agents";
import DamageReports from "./pages/DamageReports";
import Invoices from "./pages/Invoices";
import RatePlans from "./pages/RatePlans";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Navigate to="/fleet" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/fleet" element={<Fleet />} />
        <Route path="/reservations" element={<Reservations />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/agents" element={<Agents />} />
        <Route path="/damage-reports" element={<DamageReports />} />
        <Route path="/invoices" element={<Invoices />} />
        <Route path="/rate-plans" element={<RatePlans />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}
