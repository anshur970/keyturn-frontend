import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AppShell from "./layouts/AppShell";
import ProtectedRoute from "./auth/ProtectedRoute";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import Dashboard from "./pages/Dashboard";
import Fleet from "./pages/Fleet";
import Reservations from "./pages/Reservations";
import Customers from "./pages/Customers";
import Agents from "./pages/Agents";
import Users from "./pages/Users";
import DamageReports from "./pages/DamageReports";
import Invoices from "./pages/Invoices";
import RatePlans from "./pages/RatePlans";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import { ROLES } from "./auth/roles";

export default function App() {
  return (
    <Routes>
      {/* Public auth routes */}
      <Route path="/auth/login" element={<Login />} />
      <Route path="/auth/register" element={<Register />} />
      
      {/* Protected routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AppShell />}>
          <Route index element={<Navigate to="/fleet" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/fleet" element={<Fleet />} />
          <Route path="/reservations" element={<Reservations />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/agents" element={<Agents />} />
          <Route element={<ProtectedRoute allowedRoles={[ROLES.ADMIN]} />}>
            <Route path="/users" element={<Users />} />
          </Route>
          <Route path="/damage-reports" element={<DamageReports />} />
          <Route path="/invoices" element={<Invoices />} />
          <Route path="/rate-plans" element={<RatePlans />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Route>
      
      {/* Catch all - redirect to login */}
      <Route path="*" element={<Navigate to="/auth/login" replace />} />
    </Routes>
  );
}
