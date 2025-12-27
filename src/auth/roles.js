export const ROLES = Object.freeze({
  ADMIN: "Admin",
  AGENT: "Agent",
  CUSTOMER: "Customer",
});

// Simple role hierarchy (Admin > Agent > Customer)
export const ROLE_RANK = Object.freeze({
  [ROLES.ADMIN]: 3,
  [ROLES.AGENT]: 2,
  [ROLES.CUSTOMER]: 1,
});

export function hasRequiredRole(userRole, allowedRoles = []) {
  if (!allowedRoles?.length) return true; // no restriction
  return allowedRoles.includes(userRole);
}

export function meetsMinRole(userRole, minRole) {
  if (!minRole) return true;
  return (ROLE_RANK[userRole] || 0) >= (ROLE_RANK[minRole] || 0);
}
