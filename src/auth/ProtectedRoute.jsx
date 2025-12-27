import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext";
import { hasRequiredRole, meetsMinRole } from "./roles";

/**
 * Usage examples:
 * <Route element={<ProtectedRoute />}> ... any authed user ... </Route>
 *
 * <Route element={<ProtectedRoute allowedRoles={[ROLES.ADMIN]} />}> ... </Route>
 *
 * <Route element={<ProtectedRoute minRole={ROLES.AGENT} />}> ... Agent or Admin ... </Route>
 */
export default function ProtectedRoute({
  allowedRoles = null, // array of roles
  minRole = null,      // role threshold
  redirectTo = "/auth/login",
}) {
  const { isAuthed, user } = useAuth();
  const location = useLocation();

  if (!isAuthed) {
    return <Navigate to={redirectTo} replace state={{ from: location.pathname }} />;
  }

  const role = user?.role;

  // If allowedRoles is provided, enforce it.
  if (Array.isArray(allowedRoles) && allowedRoles.length > 0) {
    if (!hasRequiredRole(role, allowedRoles)) {
      return <Navigate to="/dashboard" replace />;
    }
  }

  // If minRole is provided, enforce hierarchy.
  if (minRole && !meetsMinRole(role, minRole)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
